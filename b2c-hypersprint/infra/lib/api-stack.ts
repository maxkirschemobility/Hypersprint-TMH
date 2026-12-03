import { CfnOutput, Duration, RemovalPolicy, Stack, StackProps } from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as ecr from 'aws-cdk-lib/aws-ecr';
import * as ecs from 'aws-cdk-lib/aws-ecs';
import * as elbv2 from 'aws-cdk-lib/aws-elasticloadbalancingv2';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as logs from 'aws-cdk-lib/aws-logs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as secretsmanager from 'aws-cdk-lib/aws-secretsmanager';
import { Construct } from 'constructs';

export const ORIGIN_HEADER = 'x-origin-verify';

export interface ApiStackProps extends StackProps {
  repository: ecr.IRepository;
  imageTag: string;
  bedrockModelId?: string;
}

/**
 * FastAPI auf ECS Fargate hinter einem ALB (HTTP, ohne Domain/Zertifikat).
 * Der ALB nimmt nur Verkehr aus CloudFront-IP-Bereichen mit passendem Geheim-Header an;
 * Nutzer erreichen die API über die CloudFront-Domain (dort sitzt die Basic Auth).
 */
export class ApiStack extends Stack {
  public readonly albDnsName: string;
  /** Dynamic Reference auf das Origin-Secret (Wert steht nie im Template). */
  public readonly originSecret: string;

  constructor(scope: Construct, id: string, props: ApiStackProps) {
    super(scope, id, props);

    // Zufälliges Geheimnis, unabhängig vom Web-Passwort. Die Prefix-List enthält alle CloudFront-
    // Distributionen weltweit; erst dieser Header unterscheidet unsere Distribution von fremden.
    const originSecret = new secretsmanager.Secret(this, 'OriginSecret', {
      description: 'Header-Wert x-origin-verify zwischen CloudFront und ALB',
      generateSecretString: { passwordLength: 48, excludePunctuation: true },
    });
    this.originSecret = originSecret.secretValue.unsafeUnwrap();

    const modelId = props.bedrockModelId ?? 'eu.anthropic.claude-sonnet-5-5';

    // Nur öffentliche Subnetze, kein NAT (spart Kosten); Tasks bekommen eine öffentliche IP.
    const vpc = new ec2.Vpc(this, 'Vpc', {
      maxAzs: 2,
      natGateways: 0,
      subnetConfiguration: [{ name: 'public', subnetType: ec2.SubnetType.PUBLIC }],
    });

    const cluster = new ecs.Cluster(this, 'Cluster', { vpc });

    // Feedback aus dem Prototyp (max. ~300 Einträge): Metadaten in DynamoDB, Screenshots in S3.
    // RETAIN: die Daten sollen ein Stack-Löschen überleben.
    const feedbackTable = new dynamodb.Table(this, 'FeedbackTable', {
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.RETAIN,
    });
    const feedbackBucket = new s3.Bucket(this, 'FeedbackBucket', {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      removalPolicy: RemovalPolicy.RETAIN,
    });

    // Gemeinsame Wissensbasis (wenige Einträge, Startbestand sät die API selbst). RETAIN wie beim Feedback.
    const wissenTable = new dynamodb.Table(this, 'WissenTable', {
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.RETAIN,
    });

    // Wissenslücken des Support-Agenten (nur anonymisierte Kernfragen, PK = Hash der normalisierten Frage). RETAIN wie oben.
    const lueckenTable = new dynamodb.Table(this, 'LueckenTable', {
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.RETAIN,
    });

    const taskDef = new ecs.FargateTaskDefinition(this, 'Task', {
      cpu: 512,
      memoryLimitMiB: 1024,
      runtimePlatform: { cpuArchitecture: ecs.CpuArchitecture.X86_64, operatingSystemFamily: ecs.OperatingSystemFamily.LINUX },
    });
    taskDef.addContainer('api', {
      image: ecs.ContainerImage.fromEcrRepository(props.repository, props.imageTag),
      portMappings: [{ containerPort: 8000 }],
      environment: {
        HS_LLM_BACKEND: 'bedrock',
        HS_BEDROCK_MODEL_ID: modelId,
        HS_AWS_REGION: this.region,
        HS_FEEDBACK_BACKEND: 'aws',
        HS_FEEDBACK_TABLE: feedbackTable.tableName,
        HS_FEEDBACK_BUCKET: feedbackBucket.bucketName,
        HS_WISSEN_BACKEND: 'aws',
        HS_WISSEN_TABLE: wissenTable.tableName,
        HS_LUECKEN_BACKEND: 'aws',
        HS_LUECKEN_TABLE: lueckenTable.tableName,
      },
      logging: ecs.LogDrivers.awsLogs({ streamPrefix: 'api', logRetention: logs.RetentionDays.ONE_WEEK }),
    });
    feedbackTable.grantReadWriteData(taskDef.taskRole);
    feedbackBucket.grantReadWrite(taskDef.taskRole);
    wissenTable.grantReadWriteData(taskDef.taskRole);
    lueckenTable.grantReadWriteData(taskDef.taskRole);
    // Bedrock: Foundation-Models (alle Regionen, weil EU-Profile über mehrere Regionen routen) + EU-Inference-Profile.
    taskDef.taskRole.addToPrincipalPolicy(
      new iam.PolicyStatement({
        actions: ['bedrock:InvokeModel', 'bedrock:InvokeModelWithResponseStream'],
        resources: [
          'arn:aws:bedrock:*::foundation-model/anthropic.*',
          `arn:aws:bedrock:*:${this.account}:inference-profile/eu.anthropic.*`,
        ],
      }),
    );

    const albSg = new ec2.SecurityGroup(this, 'AlbSg', { vpc, description: 'ALB: nur CloudFront', allowAllOutbound: true });
    albSg.addIngressRule(
      ec2.Peer.prefixList(
        // Von AWS verwaltete Liste "com.amazonaws.global.cloudfront.origin-facing" (eu-central-1)
        'pl-a3a144ca',
      ),
      ec2.Port.tcp(80),
      'CloudFront origin-facing',
    );

    const alb = new elbv2.ApplicationLoadBalancer(this, 'Alb', {
      vpc,
      internetFacing: true,
      securityGroup: albSg,
      idleTimeout: Duration.seconds(60),
    });
    const listener = alb.addListener('Http', {
      port: 80,
      open: false, // sonst 0.0.0.0/0 auf Port 80; erlaubt ist nur die CloudFront-Prefix-List
      defaultAction: elbv2.ListenerAction.fixedResponse(403, { contentType: 'text/plain', messageBody: 'Forbidden' }),
    });

    const service = new ecs.FargateService(this, 'Service', {
      cluster,
      taskDefinition: taskDef,
      desiredCount: 1,
      assignPublicIp: true,
      minHealthyPercent: 100,
      circuitBreaker: { rollback: true },
    });
    service.connections.allowFrom(albSg, ec2.Port.tcp(8000));

    listener.addTargets('Api', {
      priority: 10,
      conditions: [elbv2.ListenerCondition.httpHeader(ORIGIN_HEADER, [this.originSecret])],
      port: 8000,
      protocol: elbv2.ApplicationProtocol.HTTP,
      targets: [service],
      healthCheck: { path: '/api/health', healthyHttpCodes: '200', interval: Duration.seconds(15) },
      deregistrationDelay: Duration.seconds(10),
    });

    this.albDnsName = alb.loadBalancerDnsName;
    new CfnOutput(this, 'AlbDnsName', { value: alb.loadBalancerDnsName });
    new CfnOutput(this, 'ModelId', { value: modelId });
  }
}

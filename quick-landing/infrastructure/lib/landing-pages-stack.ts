import {
  CfnOutput,
  Fn,
  PermissionsBoundary,
  RemovalPolicy,
  Stack,
  type StackProps,
} from "aws-cdk-lib";
import type { ICluster } from "aws-cdk-lib/aws-ecs";
import type { ApplicationListenerRule } from "aws-cdk-lib/aws-elasticloadbalancingv2";
import { Secret } from "aws-cdk-lib/aws-secretsmanager";
import type { Construct } from "constructs";
import type { LandingPagesConfig } from "../config/types";
import { requireContext } from "./require-context";
import { configureAutoScaling } from "./resources/configure-autoscaling";
import { createEcsInfrastructureRole } from "./resources/create-ecs-infrastructure-role";
import { createExecutionRole } from "./resources/create-execution-role";
import { createFargateService } from "./resources/create-fargate-service";
import { createHostListenerRule } from "./resources/create-host-listener-rule";
import { createLogGroup } from "./resources/create-log-group";
import { createOwnCluster } from "./resources/create-own-cluster";
import { createTargetGroup } from "./resources/create-target-group";
import { createTaskDefinition } from "./resources/create-task-definition";
import { createTaskRole } from "./resources/create-task-role";
import {
  getEcrRepositoryByName,
  getEcrRepositoryFromExport,
} from "./resources/get-ecr-repository";
import { getExistingCluster } from "./resources/get-existing-cluster";
import { getSharedCluster } from "./resources/get-shared-cluster";
import { importAlb } from "./resources/import-alb";
import { wireServiceToAlb } from "./resources/wire-service-to-alb";

export interface LandingPagesStackProps extends StackProps {
  readonly config: LandingPagesConfig;
}

export class LandingPagesStack extends Stack {
  constructor(scope: Construct, id: string, props: LandingPagesStackProps) {
    const { config, ...stackProps } = props;
    super(scope, id, {
      permissionsBoundary: PermissionsBoundary.fromArn(
        Fn.importValue(config.permissionsBoundaryExportName),
      ),
      ...stackProps,
    });

    const imageTag = requireContext(this, "imageTag");
    const serviceName = config.serviceName;

    const cluster: ICluster =
      config.cluster.kind === "shared"
        ? getSharedCluster(this, "SharedCluster", config.cluster.exportName)
        : config.cluster.kind === "own"
          ? createOwnCluster(this, "Cluster", config.cluster.name)
          : getExistingCluster(this, "Cluster", config.cluster.name);

    const appRepository =
      config.repositories.kind === "import"
        ? getEcrRepositoryFromExport(
            this,
            "AppRepository",
            config.repositories.appExportName,
          )
        : getEcrRepositoryByName(this, "AppRepository", config.repositories.appName);

    const datadog = config.datadog;
    const fluentBitImageTag = datadog
      ? requireContext(this, "fluentBitImageTag")
      : undefined;
    const logRouterRepository = datadog
      ? getEcrRepositoryFromExport(
          this,
          "LogRouterRepository",
          datadog.logRouterExportName,
        )
      : undefined;
    const datadogSecret = datadog
      ? Secret.fromSecretNameV2(this, "DatadogApiKeySecret", datadog.apiKeySecretName)
      : undefined;

    const basicAuthSecret = config.basicAuth
      ? Secret.fromSecretNameV2(this, "BasicAuthSecret", config.basicAuth.secretName)
      : undefined;

    const logGroup = createLogGroup(this, "RouterLogGroup", {
      logGroupName: `/ecs/${serviceName}`,
      removalPolicy:
        config.envName === "prod" ? RemovalPolicy.RETAIN : RemovalPolicy.DESTROY,
    });
    const executionRole = createExecutionRole(this, "ExecutionRole", {
      roleName: `${serviceName}-ecs-task-execution-role`,
      appRepository,
      logRouterRepository,
      datadogSecret,
      basicAuthSecret,
      logGroup,
    });
    const taskRole = createTaskRole(this, "TaskRole", `${serviceName}-ecs-task-role`);
    const infrastructureRole = createEcsInfrastructureRole(
      this,
      "EcsInfrastructureRole",
      `${serviceName}-ecs-infrastructure-role`,
    );

    const taskDefinition = createTaskDefinition(this, "TaskDefinition", {
      config,
      executionRole,
      taskRole,
      appRepository,
      logRouterRepository,
      imageTag,
      fluentBitImageTag,
      datadogSecret,
      basicAuthSecret,
      logGroup,
    });

    const alb = importAlb(this, "SharedAlb", resolveAlbRef(config));
    const blueTargetGroup = createTargetGroup(this, "BlueTargetGroup", {
      vpc: cluster.vpc,
      config,
    });
    const greenTargetGroup = createTargetGroup(this, "GreenTargetGroup", {
      vpc: cluster.vpc,
      config,
    });
    const productionRule: ApplicationListenerRule = createHostListenerRule(
      this,
      "HostListenerRule",
      {
        listener: alb.listener,
        targetGroup: blueTargetGroup,
        config,
      },
    );
    // ECS blue/green attaches GreenTargetGroup to the listener rule at runtime,
    // so CloudFormation must delete the rule before GreenTargetGroup on rollback.
    productionRule.node.addDependency(greenTargetGroup);

    const service = createFargateService(this, "FargateService", {
      cluster,
      taskDefinition,
      config,
    });

    wireServiceToAlb("ServiceAlb", {
      config,
      alb,
      service,
      blueTargetGroup,
      greenTargetGroup,
      productionRule,
      infrastructureRole,
    });

    configureAutoScaling(service, config);

    new CfnOutput(this, "LandingPagesUrl", {
      value: `https://${config.hostHeader}`,
      description: `Landing pages URL (${config.envName})`,
    });
  }
}

function resolveAlbRef(config: LandingPagesConfig): {
  listenerArn: string;
  securityGroupId: string;
} {
  const lb = config.loadBalancer;
  if (lb.kind === "existing") {
    return { listenerArn: lb.listenerArn, securityGroupId: lb.securityGroupId };
  }
  return {
    listenerArn: Fn.importValue(`${lb.albName}-listener-arn`).toString(),
    securityGroupId: Fn.importValue(`${lb.albName}-security-group-id`).toString(),
  };
}

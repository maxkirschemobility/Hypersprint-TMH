import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { App } from 'aws-cdk-lib';
import { Match, Template } from 'aws-cdk-lib/assertions';
import { describe, expect, it } from 'vitest';
import { basicAuthFunctionCode } from '../lib/basic-auth';
import { ApiStack } from '../lib/api-stack';
import { RegistryStack } from '../lib/registry-stack';
import { RunnerStack } from '../lib/runner-stack';
import { WebStack } from '../lib/web-stack';

const env = { account: '111111111111', region: 'eu-central-1' };

function siteDir() {
  const dir = mkdtempSync(join(tmpdir(), 'site-'));
  writeFileSync(join(dir, 'index.html'), '<h1>x</h1>');
  return dir;
}

describe('WebStack', () => {
  const stack = new WebStack(new App(), 'Web', {
    env,
    siteAssetPath: siteDir(),
    username: 'tmhe',
    password: 'geheim-1234',
  });
  const template = Template.fromStack(stack);

  it('sperrt den Bucket für den öffentlichen Zugriff', () => {
    template.hasResourceProperties('AWS::S3::Bucket', {
      PublicAccessBlockConfiguration: Match.objectLike({ BlockPublicAcls: true, RestrictPublicBuckets: true }),
    });
  });

  it('schützt die Distribution per Viewer-Request-Funktion', () => {
    template.hasResourceProperties('AWS::CloudFront::Distribution', {
      DistributionConfig: Match.objectLike({
        DefaultCacheBehavior: Match.objectLike({
          FunctionAssociations: [Match.objectLike({ EventType: 'viewer-request' })],
          ViewerProtocolPolicy: 'redirect-to-https',
        }),
      }),
    });
  });

  it('lehnt zu kurze Passwörter ab', () => {
    expect(
      () => new WebStack(new App(), 'W2', { env, siteAssetPath: siteDir(), username: 'a', password: 'kurz' }),
    ).toThrow();
  });
});

describe('basicAuthFunctionCode', () => {
  it('enthält die erwartete Basic-Auth-Kennung', () => {
    const code = basicAuthFunctionCode('tmhe', 'geheim-1234');
    expect(code).toContain(Buffer.from('tmhe:geheim-1234').toString('base64'));
    expect(code).toContain('statusCode: 401');
  });
});

describe('RegistryStack', () => {
  it('Image-Tags sind unveränderlich', () => {
    const t = Template.fromStack(new RegistryStack(new App(), 'Reg2', { env }));
    t.hasResourceProperties('AWS::ECR::Repository', { ImageTagMutability: 'IMMUTABLE' });
  });
});

describe('RunnerStack', () => {
  const template = Template.fromStack(
    new RunnerStack(new App(), 'Runner', { env, gitlabUrl: 'https://gitlab.example' }),
  );

  it('hat keine eingehenden Regeln', () => {
    const groups = template.findResources('AWS::EC2::SecurityGroup');
    for (const g of Object.values(groups)) {
      expect((g as any).Properties.SecurityGroupIngress).toBeUndefined();
    }
  });

  it('lädt den Runner in gepinnter Version mit Prüfsumme', () => {
    const json = JSON.stringify(template.findResources('AWS::EC2::Instance'));
    expect(json).toContain('/v19.6.1/binaries/');
    expect(json).toContain('sha256sum -c');
    expect(json).not.toContain('/latest/');
  });

  it('erzwingt IMDSv2 mit Hop-Limit 2', () => {
    template.hasResourceProperties('AWS::EC2::Instance', {
      MetadataOptions: { HttpTokens: 'required', HttpPutResponseHopLimit: 2, HttpEndpoint: 'enabled' },
    });
  });

  it('darf nur CDK-Bootstrap-Rollen übernehmen', () => {
    template.hasResourceProperties('AWS::IAM::Policy', {
      PolicyDocument: Match.objectLike({
        Statement: Match.arrayWith([
          Match.objectLike({
            Action: 'sts:AssumeRole',
            Resource: [
              'deploy', 'file-publishing', 'image-publishing', 'lookup',
            ].map((k) => `arn:aws:iam::111111111111:role/cdk-hnb659fds-${k}-role-111111111111-eu-central-1`),
          }),
        ]),
      }),
    });
  });
});

describe('ApiStack', () => {
  const app = new App();
  const registry = new RegistryStack(app, 'Reg', { env });
  const api = new ApiStack(app, 'Api', { env, repository: registry.apiRepo, imageTag: 'abc123' });
  const template = Template.fromStack(api);

  it('läuft auf Fargate x86 mit dem getaggten ECR-Image', () => {
    template.hasResourceProperties('AWS::ECS::TaskDefinition', {
      RuntimePlatform: Match.objectLike({ CpuArchitecture: 'X86_64' }),
      ContainerDefinitions: [Match.objectLike({ Image: Match.anyValue(), PortMappings: [Match.objectLike({ ContainerPort: 8000 })] })],
    });
  });

  it('erlaubt Bedrock nur für Anthropic-Modelle', () => {
    template.hasResourceProperties('AWS::IAM::Policy', {
      PolicyDocument: Match.objectLike({
        Statement: Match.arrayWith([
          Match.objectLike({
            Action: ['bedrock:InvokeModel', 'bedrock:InvokeModelWithResponseStream'],
            Resource: Match.arrayWith([Match.stringLikeRegexp('foundation-model/anthropic')]),
          }),
        ]),
      }),
    });
  });

  it('Feedback: Tabelle und gesperrter Bucket bleiben beim Löschen erhalten, Task darf lesen/schreiben', () => {
    template.hasResource('AWS::DynamoDB::Table', { DeletionPolicy: 'Retain' });
    template.hasResource('AWS::S3::Bucket', {
      DeletionPolicy: 'Retain',
      Properties: Match.objectLike({ PublicAccessBlockConfiguration: Match.objectLike({ BlockPublicAcls: true, RestrictPublicBuckets: true }) }),
    });
    template.hasResourceProperties('AWS::ECS::TaskDefinition', {
      ContainerDefinitions: [
        Match.objectLike({
          Environment: Match.arrayWith([
            { Name: 'HS_FEEDBACK_BACKEND', Value: 'aws' },
            Match.objectLike({ Name: 'HS_FEEDBACK_TABLE' }),
            Match.objectLike({ Name: 'HS_FEEDBACK_BUCKET' }),
          ]),
        }),
      ],
    });
    template.hasResourceProperties('AWS::IAM::Policy', {
      PolicyDocument: Match.objectLike({
        Statement: Match.arrayWith([
          Match.objectLike({ Action: Match.arrayWith(['dynamodb:Scan', 'dynamodb:PutItem', 'dynamodb:UpdateItem']) }),
          Match.objectLike({ Action: Match.arrayWith(['s3:GetObject*', 's3:PutObject']) }),
        ]),
      }),
    });
  });

  it('Wissensbasis: eigene Tabelle (id, on demand, Retain), Env für den Container, Task darf lesen/schreiben', () => {
    template.resourceCountIs('AWS::DynamoDB::Table', 3);
    const tabellen = template.findResources('AWS::DynamoDB::Table', {
      DeletionPolicy: 'Retain',
      Properties: { BillingMode: 'PAY_PER_REQUEST', KeySchema: [{ AttributeName: 'id', KeyType: 'HASH' }] },
    });
    const wissenId = Object.keys(tabellen).find((id) => id.startsWith('WissenTable'));
    expect(wissenId).toBeDefined();
    template.hasResourceProperties('AWS::ECS::TaskDefinition', {
      ContainerDefinitions: [
        Match.objectLike({
          Environment: Match.arrayWith([
            { Name: 'HS_WISSEN_BACKEND', Value: 'aws' },
            { Name: 'HS_WISSEN_TABLE', Value: { Ref: wissenId } },
          ]),
        }),
      ],
    });
    template.hasResourceProperties('AWS::IAM::Policy', {
      PolicyDocument: Match.objectLike({
        Statement: Match.arrayWith([
          Match.objectLike({
            Action: Match.arrayWith(['dynamodb:GetItem', 'dynamodb:Scan', 'dynamodb:PutItem', 'dynamodb:UpdateItem']),
            Resource: Match.arrayWith([{ 'Fn::GetAtt': [wissenId, 'Arn'] }]),
          }),
        ]),
      }),
    });
  });

  it('Wissenslücken: eigene Tabelle (id, on demand, Retain), Env für den Container, Task darf lesen/schreiben', () => {
    const tabellen = template.findResources('AWS::DynamoDB::Table', {
      DeletionPolicy: 'Retain',
      Properties: { BillingMode: 'PAY_PER_REQUEST', KeySchema: [{ AttributeName: 'id', KeyType: 'HASH' }] },
    });
    const lueckenId = Object.keys(tabellen).find((id) => id.startsWith('LueckenTable'));
    expect(lueckenId).toBeDefined();
    template.hasResourceProperties('AWS::ECS::TaskDefinition', {
      ContainerDefinitions: [
        Match.objectLike({
          Environment: Match.arrayWith([
            { Name: 'HS_LUECKEN_BACKEND', Value: 'aws' },
            { Name: 'HS_LUECKEN_TABLE', Value: { Ref: lueckenId } },
          ]),
        }),
      ],
    });
    template.hasResourceProperties('AWS::IAM::Policy', {
      PolicyDocument: Match.objectLike({
        Statement: Match.arrayWith([
          Match.objectLike({
            Action: Match.arrayWith(['dynamodb:GetItem', 'dynamodb:Scan', 'dynamodb:PutItem', 'dynamodb:UpdateItem']),
            Resource: Match.arrayWith([{ 'Fn::GetAtt': [lueckenId, 'Arn'] }]),
          }),
        ]),
      }),
    });
  });

  it('ALB: Standard 403, Weiterleitung nur mit Geheim-Header', () => {
    template.hasResourceProperties('AWS::ElasticLoadBalancingV2::Listener', {
      DefaultActions: [Match.objectLike({ FixedResponseConfig: Match.objectLike({ StatusCode: '403' }) })],
    });
    template.hasResourceProperties('AWS::ElasticLoadBalancingV2::ListenerRule', {
      Conditions: [Match.objectLike({ HttpHeaderConfig: Match.objectLike({ Values: [Match.objectLike({ 'Fn::Join': Match.anyValue() })] }) })],
    });
  });

  it('ALB ist nur über die CloudFront-Prefix-List auf Port 80 erreichbar, nie für 0.0.0.0/0', () => {
    template.hasResourceProperties('AWS::EC2::SecurityGroupIngress', {
      SourcePrefixListId: 'pl-a3a144ca',
      FromPort: 80,
    });
    const groups = template.findResources('AWS::EC2::SecurityGroup');
    for (const g of Object.values(groups)) {
      const ingress = (g.Properties.SecurityGroupIngress ?? []) as { CidrIp?: string }[];
      expect(ingress.some((r) => r.CidrIp === '0.0.0.0/0')).toBe(false);
    }
  });

  it('Origin-Secret ist zufällig und steht nicht im Template', () => {
    template.hasResourceProperties('AWS::SecretsManager::Secret', {
      GenerateSecretString: Match.objectLike({ PasswordLength: 48 }),
    });
    const rule = JSON.stringify(template.findResources('AWS::ElasticLoadBalancingV2::ListenerRule'));
    expect(rule).toContain('{{resolve:secretsmanager:');
  });

  it('Health-Check zeigt auf /api/health', () => {
    template.hasResourceProperties('AWS::ElasticLoadBalancingV2::TargetGroup', {
      HealthCheckPath: '/api/health',
    });
  });
});

describe('WebStack mit API', () => {
  const stack = new WebStack(new App(), 'WebApi', {
    env,
    siteAssetPath: siteDir(),
    username: 'tmhe',
    password: 'geheim-1234',
    api: { albDnsName: 'alb.example.eu-central-1.elb.amazonaws.com', originSecret: 'geheim' },
  });
  const template = Template.fromStack(stack);

  it('leitet den Authorization-Header nicht an den ALB weiter', () => {
    template.hasResourceProperties('AWS::CloudFront::OriginRequestPolicy', {
      OriginRequestPolicyConfig: Match.objectLike({
        HeadersConfig: { HeaderBehavior: 'whitelist', Headers: Match.not(Match.arrayWith(['Authorization'])) },
        CookiesConfig: { CookieBehavior: 'none' },
      }),
    });
  });

  it('leitet /api/* ohne Cache an den ALB mit Geheim-Header, ebenfalls hinter der Basic Auth', () => {
    template.hasResourceProperties('AWS::CloudFront::Distribution', {
      DistributionConfig: Match.objectLike({
        CacheBehaviors: [
          Match.objectLike({
            PathPattern: '/api/*',
            ViewerProtocolPolicy: 'https-only',
            FunctionAssociations: [Match.objectLike({ EventType: 'viewer-request' })],
          }),
        ],
        Origins: Match.arrayWith([
          Match.objectLike({
            OriginCustomHeaders: [{ HeaderName: 'x-origin-verify', HeaderValue: 'geheim' }],
            CustomOriginConfig: Match.objectLike({ OriginProtocolPolicy: 'http-only', OriginReadTimeout: 60 }),
          }),
        ]),
      }),
    });
  });
});

describe('basicAuthFunctionCode: API-Pfade', () => {
  it('schreibt /api/-Pfade nicht auf index.html um', () => {
    const code = basicAuthFunctionCode('tmhe', 'geheim-1234');
    const handler = new Function(`${code}; return handler;`)() as (e: unknown) => { uri?: string; statusCode?: number };
    const auth = { value: 'Basic ' + Buffer.from('tmhe:geheim-1234').toString('base64') };
    const run = (uri: string) => handler({ request: { uri, headers: { authorization: auth } } });
    expect(run('/api/chat').uri).toBe('/api/chat');
    expect(run('/').uri).toBe('/index.html');
    expect(run('/seite').uri).toBe('/seite/index.html');
  });
});

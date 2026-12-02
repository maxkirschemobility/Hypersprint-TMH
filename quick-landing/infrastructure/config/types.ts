export type ClusterConfig =
  | { kind: "shared"; exportName: string }
  | { kind: "own"; name: string }
  | { kind: "existing"; name: string };

export type LoadBalancerConfig =
  | { kind: "shared"; albName: string }
  | { kind: "existing"; listenerArn: string; securityGroupId: string };

export type RepositoryConfig =
  | { kind: "import"; appExportName: string }
  | { kind: "byName"; appName: string };

export interface DatadogConfig {
  apiKeySecretName: string;
  /** Export of the fluent-bit log-router repository published by business-it-infrastructure. */
  logRouterExportName: string;
}

export interface BasicAuthConfig {
  /**
   * Secrets Manager secret whose value is one htpasswd line, `user:$apr1$...`.
   * Beta only: prod has no secret, so basic auth stays off there.
   */
  secretName: string;
}

export interface LandingPagesConfig {
  account: string;
  region: string;
  envName: "prod" | "beta";
  /** ECS service name, task family, log group and IAM role name prefix. */
  serviceName: string;
  /** CloudFormation stack name. The CDK construct id stays `landing-pages-stack`. */
  stackName: string;
  hostHeader: string;
  /**
   * Explicit priority on the shared ALB listener. Prod 6000, beta 6001.
   * TODO: register both in the platform priority registry in business-it-infrastructure.
   */
  listenerRulePriority: number;
  cluster: ClusterConfig;
  loadBalancer: LoadBalancerConfig;
  repositories: RepositoryConfig;
  /** Export name of the machine-users write-access policy used as permissions boundary. */
  permissionsBoundaryExportName: string;
  /**
   * Must stay 8080: the shared ALB security group (business-it-infrastructure
   * create-alb.ts) only allows egress on 80, 8080, 4000 and 443.
   */
  containerPort: number;
  healthCheckPath: string;
  cpu: number;
  memoryMiB: number;
  desiredCount: number;
  maxCount: number;
  cpuTargetUtilizationPercent: number;
  /** When unset, the Datadog FireLens router is skipped and logs go to CloudWatch. */
  datadog?: DatadogConfig;
  /** When unset, the site is served without a login. */
  basicAuth?: BasicAuthConfig;
}

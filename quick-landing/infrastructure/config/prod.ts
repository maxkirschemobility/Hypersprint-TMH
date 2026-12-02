import type { LandingPagesConfig } from "./types";

export const prod: LandingPagesConfig = {
  account: "842676017187",
  region: "eu-west-1",
  envName: "prod",
  serviceName: "landing-pages",
  stackName: "landing-pages-prod-stack",
  hostHeader: "go.mobilityhouse.com",
  listenerRulePriority: 6000,
  cluster: { kind: "existing", name: "webpresence-apollo-prod-eu-ecs-cluster" },
  loadBalancer: {
    kind: "existing",
    listenerArn:
      "arn:aws:elasticloadbalancing:eu-west-1:842676017187:listener/app/webpresence-apollo-prod-eu-alb/10d4079b93f3fad0/9caf253d43689fdf",
    securityGroupId: "sg-06abea6a1a29d74aa",
  },
  repositories: {
    kind: "byName",
    appName: "landing-pages-prod",
  },
  permissionsBoundaryExportName:
    "machine-users-policy:write-access:web-presence-apollo:v12:arn",
  containerPort: 8080,
  healthCheckPath: "/healthz",
  cpu: 256,
  memoryMiB: 512,
  desiredCount: 2,
  maxCount: 6,
  cpuTargetUtilizationPercent: 60,
};

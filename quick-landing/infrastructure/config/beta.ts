import type { LandingPagesConfig } from "./types";

export const beta: LandingPagesConfig = {
  account: "476114120956",
  region: "eu-west-1",
  envName: "beta",
  serviceName: "landing-pages-beta",
  stackName: "landing-pages-beta-stack",
  hostHeader: "landing-pages.beta-new.webpresence.tmh.cloud",
  listenerRulePriority: 6001,
  cluster: { kind: "own", name: "landing-pages-beta" },
  loadBalancer: {
    kind: "existing",
    listenerArn:
      "arn:aws:elasticloadbalancing:eu-west-1:476114120956:listener/app/webpresence-apollo-beta-eu-alb/0ad08456d2ea4cb4/b4f242980893c3bc",
    securityGroupId: "sg-00d8100ed1b7b034f",
  },
  repositories: {
    kind: "byName",
    appName: "landing-pages-beta",
  },
  permissionsBoundaryExportName:
    "machine-users-policy:write-access:web-presence-apollo:v12:arn",
  containerPort: 8080,
  healthCheckPath: "/healthz",
  cpu: 256,
  memoryMiB: 512,
  desiredCount: 1,
  maxCount: 6,
  cpuTargetUtilizationPercent: 60,
  basicAuth: { secretName: "landing-pages-beta/basic-auth" },
};

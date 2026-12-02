import { Vpc } from "aws-cdk-lib/aws-ec2";
import { Cluster, ContainerInsights, type ICluster } from "aws-cdk-lib/aws-ecs";
import type { Construct } from "constructs";
import { LANDING_VPC_NAME } from "./landing-network";

export function createOwnCluster(
  scope: Construct,
  id: string,
  clusterName: string,
): ICluster {
  const vpc = Vpc.fromLookup(scope, `${id}Vpc`, {
    vpcName: LANDING_VPC_NAME,
  });

  return new Cluster(scope, id, {
    clusterName,
    vpc,
    containerInsightsV2: ContainerInsights.ENHANCED,
  });
}

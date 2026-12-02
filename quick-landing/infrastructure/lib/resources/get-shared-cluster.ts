import { Fn } from "aws-cdk-lib";
import { Vpc } from "aws-cdk-lib/aws-ec2";
import { Cluster, type ICluster } from "aws-cdk-lib/aws-ecs";
import type { Construct } from "constructs";
import { LANDING_VPC_NAME } from "./landing-network";

export function getSharedCluster(
  scope: Construct,
  id: string,
  exportName: string,
): ICluster {
  const vpc = Vpc.fromLookup(scope, `${id}Vpc`, {
    vpcName: LANDING_VPC_NAME,
  });

  return Cluster.fromClusterAttributes(scope, id, {
    clusterName: Fn.importValue(exportName).toString(),
    vpc,
  });
}

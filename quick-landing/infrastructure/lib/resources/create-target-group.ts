import { Duration } from "aws-cdk-lib";
import type { IVpc } from "aws-cdk-lib/aws-ec2";
import {
  ApplicationProtocol,
  ApplicationTargetGroup,
  TargetType,
} from "aws-cdk-lib/aws-elasticloadbalancingv2";
import type { Construct } from "constructs";
import type { LandingPagesConfig } from "../../config/types";

export interface CreateTargetGroupProps {
  readonly vpc: IVpc;
  readonly config: LandingPagesConfig;
}

export function createTargetGroup(
  scope: Construct,
  id: string,
  props: CreateTargetGroupProps,
): ApplicationTargetGroup {
  return new ApplicationTargetGroup(scope, id, {
    vpc: props.vpc,
    port: props.config.containerPort,
    protocol: ApplicationProtocol.HTTP,
    targetType: TargetType.IP,
    deregistrationDelay: Duration.seconds(30),
    healthCheck: {
      path: props.config.healthCheckPath,
      interval: Duration.seconds(15),
      timeout: Duration.seconds(10),
      healthyThresholdCount: 2,
      unhealthyThresholdCount: 3,
      healthyHttpCodes: "200",
    },
  });
}

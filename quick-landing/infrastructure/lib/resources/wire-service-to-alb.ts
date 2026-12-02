import { Port } from "aws-cdk-lib/aws-ec2";
import {
  AlternateTarget,
  type FargateService,
  ListenerRuleConfiguration,
} from "aws-cdk-lib/aws-ecs";
import type {
  ApplicationListenerRule,
  ApplicationTargetGroup,
} from "aws-cdk-lib/aws-elasticloadbalancingv2";
import type * as iam from "aws-cdk-lib/aws-iam";
import type { LandingPagesConfig } from "../../config/types";
import type { Alb } from "./import-alb";

export interface WireServiceToAlbProps {
  readonly config: LandingPagesConfig;
  readonly alb: Alb;
  readonly service: FargateService;
  readonly blueTargetGroup: ApplicationTargetGroup;
  readonly greenTargetGroup: ApplicationTargetGroup;
  readonly productionRule: ApplicationListenerRule;
  readonly infrastructureRole: iam.IRole;
}

export function wireServiceToAlb(id: string, props: WireServiceToAlbProps): void {
  const { config } = props;

  props.service.connections.allowFrom(
    props.alb.securityGroup,
    Port.tcp(config.containerPort),
    `Allow the shared ALB to reach ${config.serviceName} tasks`,
  );

  props.blueTargetGroup.addTarget(
    props.service.loadBalancerTarget({
      containerName: config.serviceName,
      containerPort: config.containerPort,
      alternateTarget: new AlternateTarget(`${id}BlueGreen`, {
        alternateTargetGroup: props.greenTargetGroup,
        productionListener: ListenerRuleConfiguration.applicationListenerRule(
          props.productionRule,
        ),
        role: props.infrastructureRole,
      }),
    }),
  );
}

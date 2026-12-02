import { type ISecurityGroup, SecurityGroup } from "aws-cdk-lib/aws-ec2";
import {
  ApplicationListener,
  type IApplicationListener,
} from "aws-cdk-lib/aws-elasticloadbalancingv2";
import type { Construct } from "constructs";

export interface Alb {
  readonly listener: IApplicationListener;
  readonly securityGroup: ISecurityGroup;
  readonly securityGroupId: string;
}

export interface AlbRef {
  readonly listenerArn: string;
  readonly securityGroupId: string;
}

export function importAlb(scope: Construct, id: string, ref: AlbRef): Alb {
  const securityGroup = SecurityGroup.fromSecurityGroupId(
    scope,
    `${id}SecurityGroup`,
    ref.securityGroupId,
  );
  const listener = ApplicationListener.fromApplicationListenerAttributes(
    scope,
    `${id}Listener`,
    {
      listenerArn: ref.listenerArn,
      defaultPort: 80,
      securityGroup,
    },
  );

  return { listener, securityGroup, securityGroupId: ref.securityGroupId };
}

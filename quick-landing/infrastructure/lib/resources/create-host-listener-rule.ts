import {
  ApplicationListenerRule,
  type ApplicationTargetGroup,
  type IApplicationListener,
  ListenerAction,
  ListenerCondition,
} from "aws-cdk-lib/aws-elasticloadbalancingv2";
import type { Construct } from "constructs";
import type { LandingPagesConfig } from "../../config/types";

export interface CreateHostListenerRuleProps {
  readonly listener: IApplicationListener;
  readonly targetGroup: ApplicationTargetGroup;
  readonly config: LandingPagesConfig;
}

/**
 * Forwards the host header to the target group that is live. ECS blue/green
 * moves this rule's traffic between the blue and green target groups.
 */
export function createHostListenerRule(
  scope: Construct,
  id: string,
  props: CreateHostListenerRuleProps,
): ApplicationListenerRule {
  return new ApplicationListenerRule(scope, id, {
    listener: props.listener,
    conditions: [ListenerCondition.hostHeaders([props.config.hostHeader])],
    priority: props.config.listenerRulePriority,
    action: ListenerAction.forward([props.targetGroup]),
  });
}

import { RemovalPolicy } from "aws-cdk-lib";
import * as logs from "aws-cdk-lib/aws-logs";
import type { Construct } from "constructs";

export interface CreateLogGroupProps {
  readonly logGroupName: string;
  readonly removalPolicy?: RemovalPolicy;
}

/** Router logs. Prod uses RETAIN to keep the audit trail; beta destroys on rollback. */
export function createLogGroup(
  scope: Construct,
  id: string,
  props: CreateLogGroupProps,
): logs.LogGroup {
  return new logs.LogGroup(scope, id, {
    logGroupName: props.logGroupName,
    retention: logs.RetentionDays.ONE_MONTH,
    removalPolicy: props.removalPolicy ?? RemovalPolicy.RETAIN,
  });
}

import type * as ecr from "aws-cdk-lib/aws-ecr";
import * as iam from "aws-cdk-lib/aws-iam";
import type * as logs from "aws-cdk-lib/aws-logs";
import type * as secretsmanager from "aws-cdk-lib/aws-secretsmanager";
import type { Construct } from "constructs";

export interface CreateExecutionRoleProps {
  readonly roleName: string;
  readonly appRepository: ecr.IRepository;
  readonly logRouterRepository?: ecr.IRepository;
  readonly datadogSecret?: secretsmanager.ISecret;
  readonly basicAuthSecret?: secretsmanager.ISecret;
  readonly logGroup: logs.ILogGroup;
}

/**
 * Pulls images, reads the Datadog key and the basic-auth secret, and writes
 * router logs. No AWS-managed execution policy: it grants logs and ECR pull on
 * every repo.
 */
export function createExecutionRole(
  scope: Construct,
  id: string,
  props: CreateExecutionRoleProps,
): iam.Role {
  const role = new iam.Role(scope, id, {
    roleName: props.roleName,
    assumedBy: new iam.ServicePrincipal("ecs-tasks.amazonaws.com"),
  });

  role.addToPolicy(
    new iam.PolicyStatement({
      effect: iam.Effect.ALLOW,
      actions: ["ecr:GetAuthorizationToken"],
      resources: ["*"],
    }),
  );

  props.appRepository.grantPull(role);
  props.logRouterRepository?.grantPull(role);
  props.datadogSecret?.grantRead(role);
  props.basicAuthSecret?.grantRead(role);
  props.logGroup.grantWrite(role);

  return role;
}

import * as iam from "aws-cdk-lib/aws-iam";
import type { Construct } from "constructs";

/** Empty by design: the static site needs no AWS access at runtime. */
export function createTaskRole(
  scope: Construct,
  id: string,
  roleName: string,
): iam.Role {
  return new iam.Role(scope, id, {
    roleName,
    assumedBy: new iam.ServicePrincipal("ecs-tasks.amazonaws.com"),
  });
}

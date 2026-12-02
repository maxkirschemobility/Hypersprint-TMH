import * as iam from "aws-cdk-lib/aws-iam";
import type { Construct } from "constructs";

/**
 * Lets ECS move the production listener rule between the blue and green target
 * groups during a deployment. This is the service role for ECS, not a deploy role.
 */
export function createEcsInfrastructureRole(
  scope: Construct,
  id: string,
  roleName: string,
): iam.Role {
  return new iam.Role(scope, id, {
    roleName,
    assumedBy: new iam.ServicePrincipal("ecs.amazonaws.com"),
    managedPolicies: [
      iam.ManagedPolicy.fromAwsManagedPolicyName(
        "AmazonECSInfrastructureRolePolicyForLoadBalancers",
      ),
    ],
  });
}

import { Duration, Fn } from "aws-cdk-lib";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import {
  DeploymentStrategy,
  FargateService,
  type ICluster,
  PropagatedTagSource,
  type TaskDefinition,
} from "aws-cdk-lib/aws-ecs";
import type { Construct } from "constructs";
import type { LandingPagesConfig } from "../../config/types";

export interface CreateFargateServiceProps {
  readonly cluster: ICluster;
  readonly taskDefinition: TaskDefinition;
  readonly config: LandingPagesConfig;
}

/**
 * Blue/green: ECS starts the full new task set on the green target group, waits
 * for health checks, shifts the listener rule, then keeps the old tasks for the
 * bake time so an automatic rollback stays instant.
 */
export function createFargateService(
  scope: Construct,
  id: string,
  props: CreateFargateServiceProps,
): FargateService {
  const subnets = [
    ec2.Subnet.fromSubnetId(
      scope,
      `${id}Subnet1`,
      Fn.importValue("custom-vpc:default:private-subnet1:id"),
    ),
    ec2.Subnet.fromSubnetId(
      scope,
      `${id}Subnet2`,
      Fn.importValue("custom-vpc:default:private-subnet2:id"),
    ),
  ];

  const taskSecurityGroup = new ec2.SecurityGroup(scope, `${id}TaskSg`, {
    description: `Security group for ${props.config.serviceName} ECS tasks`,
    vpc: props.cluster.vpc,
    allowAllOutbound: true,
  });

  return new FargateService(scope, id, {
    cluster: props.cluster,
    taskDefinition: props.taskDefinition,
    serviceName: props.config.serviceName,
    desiredCount: props.config.desiredCount,
    enableECSManagedTags: true,
    enableExecuteCommand: false,
    propagateTags: PropagatedTagSource.SERVICE,
    assignPublicIp: false,
    vpcSubnets: { subnets },
    securityGroups: [taskSecurityGroup],
    circuitBreaker: {
      enable: true,
      rollback: true,
    },
    maxHealthyPercent: 200,
    minHealthyPercent: 75,
    healthCheckGracePeriod: Duration.seconds(60),
    deploymentStrategy: DeploymentStrategy.BLUE_GREEN,
    bakeTime: Duration.minutes(5),
  });
}

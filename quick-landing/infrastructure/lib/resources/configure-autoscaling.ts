import { Duration } from "aws-cdk-lib";
import type { FargateService } from "aws-cdk-lib/aws-ecs";
import type { LandingPagesConfig } from "../../config/types";

export function configureAutoScaling(
  service: FargateService,
  config: LandingPagesConfig,
): void {
  const scaling = service.autoScaleTaskCount({
    minCapacity: config.desiredCount,
    maxCapacity: config.maxCount,
  });

  scaling.scaleOnCpuUtilization("CpuScaling", {
    targetUtilizationPercent: config.cpuTargetUtilizationPercent,
    scaleOutCooldown: Duration.seconds(60),
    scaleInCooldown: Duration.seconds(300),
  });
}

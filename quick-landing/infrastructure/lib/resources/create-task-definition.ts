import { Duration } from "aws-cdk-lib";
import type * as ecr from "aws-cdk-lib/aws-ecr";
import * as ecs from "aws-cdk-lib/aws-ecs";
import type * as iam from "aws-cdk-lib/aws-iam";
import type * as logs from "aws-cdk-lib/aws-logs";
import type * as secretsmanager from "aws-cdk-lib/aws-secretsmanager";
import type { Construct } from "constructs";
import type { LandingPagesConfig } from "../../config/types";

export interface CreateTaskDefinitionProps {
  readonly config: LandingPagesConfig;
  readonly executionRole: iam.IRole;
  readonly taskRole: iam.IRole;
  readonly appRepository: ecr.IRepository;
  readonly logRouterRepository?: ecr.IRepository;
  readonly imageTag: string;
  readonly fluentBitImageTag?: string;
  readonly datadogSecret?: secretsmanager.ISecret;
  readonly basicAuthSecret?: secretsmanager.ISecret;
  readonly logGroup: logs.ILogGroup;
}

export function createTaskDefinition(
  scope: Construct,
  id: string,
  props: CreateTaskDefinitionProps,
): ecs.FargateTaskDefinition {
  const { config } = props;

  const taskDefinition = new ecs.FargateTaskDefinition(scope, id, {
    family: config.serviceName,
    cpu: config.cpu,
    memoryLimitMiB: config.memoryMiB,
    executionRole: props.executionRole,
    taskRole: props.taskRole,
  });

  // The root filesystem is read-only. nginx writes its pid, temp files and
  // cache here, so these paths are ephemeral task volumes.
  taskDefinition.addVolume({ name: "nginx-tmp" });
  taskDefinition.addVolume({ name: "nginx-cache" });

  // Fargate creates empty ephemeral volumes owned by root:root (0755), so
  // UID 101 cannot write to /tmp until an init container fixes ownership.
  const volumeInit = taskDefinition.addContainer("VolumeInit", {
    containerName: `${config.serviceName}-volume-init`,
    image: ecs.ContainerImage.fromEcrRepository(props.appRepository, props.imageTag),
    essential: false,
    readonlyRootFilesystem: true,
    user: "0",
    entryPoint: ["sh", "-c"],
    command: ["chown 101:101 /tmp /var/cache/nginx && chmod 1777 /tmp"],
    logging: ecs.LogDrivers.awsLogs({
      streamPrefix: `${config.serviceName}-volume-init`,
      logGroup: props.logGroup,
    }),
  });
  volumeInit.addMountPoints(
    {
      containerPath: "/tmp",
      sourceVolume: "nginx-tmp",
      readOnly: false,
    },
    {
      containerPath: "/var/cache/nginx",
      sourceVolume: "nginx-cache",
      readOnly: false,
    },
  );

  const container = taskDefinition.addContainer("Container", {
    containerName: config.serviceName,
    image: ecs.ContainerImage.fromEcrRepository(props.appRepository, props.imageTag),
    essential: true,
    readonlyRootFilesystem: true,
    portMappings: [
      {
        containerPort: config.containerPort,
        protocol: ecs.Protocol.TCP,
      },
    ],
    // busybox wget ships in the nginx-unprivileged alpine image. curl does not.
    healthCheck: {
      command: [
        "CMD-SHELL",
        `wget -q -O /dev/null http://localhost:${config.containerPort}${config.healthCheckPath} || exit 1`,
      ],
      interval: Duration.seconds(30),
      timeout: Duration.seconds(5),
      retries: 3,
      startPeriod: Duration.seconds(60),
    },
    logging: props.datadogSecret
      ? new ecs.FireLensLogDriver({
          options: {
            Name: "datadog",
            Host: "http-intake.logs.datadoghq.eu",
            dd_service: config.serviceName,
            dd_source: "nginx",
            dd_tags: `env:${config.envName},project:business-it,service:${config.serviceName}`,
            TLS: "on",
            provider: "ecs",
          },
          secretOptions: {
            apikey: ecs.Secret.fromSecretsManager(props.datadogSecret),
          },
        })
      : ecs.LogDrivers.awsLogs({
          streamPrefix: config.serviceName,
          logGroup: props.logGroup,
        }),
    secrets: props.basicAuthSecret
      ? {
          BASIC_AUTH_HTPASSWD: ecs.Secret.fromSecretsManager(props.basicAuthSecret),
        }
      : undefined,
  });

  container.addMountPoints(
    {
      containerPath: "/tmp",
      sourceVolume: "nginx-tmp",
      readOnly: false,
    },
    {
      containerPath: "/var/cache/nginx",
      sourceVolume: "nginx-cache",
      readOnly: false,
    },
  );
  container.addContainerDependencies({
    container: volumeInit,
    condition: ecs.ContainerDependencyCondition.SUCCESS,
  });

  const hasRouter = Boolean(props.logRouterRepository && props.fluentBitImageTag);
  if (Boolean(props.datadogSecret) !== hasRouter) {
    throw new Error(
      "Datadog logging needs the API key secret, the log router repository, and the fluent-bit tag together, or none of them",
    );
  }

  if (props.logRouterRepository && props.fluentBitImageTag) {
    new ecs.FirelensLogRouter(scope, "LogRouter", {
      taskDefinition,
      containerName: "log-router",
      image: ecs.ContainerImage.fromEcrRepository(
        props.logRouterRepository,
        props.fluentBitImageTag,
      ),
      environment: {
        aws_fluent_bit_init_file_1: "/fluent-bit/etc/custom-datadog.conf",
      },
      dockerLabels: {
        "com.datadoghq.tags.env": config.envName,
        "com.datadoghq.tags.service": `${config.serviceName}-log-router`,
      },
      firelensConfig: {
        type: ecs.FirelensLogRouterType.FLUENTBIT,
        options: {
          enableECSLogMetadata: true,
        },
      },
      memoryReservationMiB: 50,
      logging: ecs.LogDrivers.awsLogs({
        streamPrefix: "log-router",
        logGroup: props.logGroup,
      }),
    });
  }

  return taskDefinition;
}

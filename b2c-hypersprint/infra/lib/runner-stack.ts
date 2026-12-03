import { CfnOutput, Stack, StackProps } from 'aws-cdk-lib';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as secretsmanager from 'aws-cdk-lib/aws-secretsmanager';
import { Construct } from 'constructs';

const BOOTSTRAP_QUALIFIER = 'hnb659fds';
// Gepinnte Runner-Version samt Prüfsumme (kein "latest" ohne Verifikation).
const RUNNER_VERSION = 'v19.6.1';
const RUNNER_SHA256 = '9a2c76ff287ce55466fdbc2590fea700ac822515556c2fc6fbda8749eefe2fc0';

export interface RunnerStackProps extends StackProps {
  gitlabUrl: string;
}

/**
 * Self-hosted GitLab Runner (Docker-Executor) auf einer EC2-Instanz.
 * Die Instanz hat nur ausgehenden Verkehr; Zugang per SSM Session Manager.
 * Deployments laufen über die Instanzrolle, die die CDK-Bootstrap-Rollen übernehmen darf.
 *
 * ACHTUNG: Jeder Job auf diesem Runner kann diese Rolle nutzen (IMDS, Hop-Limit 2) und damit deployen.
 * Der Runner MUSS in GitLab als "protected" (nur Jobs auf geschützten Branches) angelegt sein
 * und darf nicht für Merge-Request-Pipelines fremder Branches offen stehen.
 */
export class RunnerStack extends Stack {
  constructor(scope: Construct, id: string, props: RunnerStackProps) {
    super(scope, id, props);

    const vpc = new ec2.Vpc(this, 'Vpc', {
      maxAzs: 2,
      natGateways: 0,
      subnetConfiguration: [{ name: 'public', subnetType: ec2.SubnetType.PUBLIC }],
    });

    const securityGroup = new ec2.SecurityGroup(this, 'Sg', {
      vpc,
      description: 'GitLab Runner: nur ausgehend',
      allowAllOutbound: true,
    });

    // Der Runner-Authentication-Token (glrt-...) wird nach dem Deploy manuell gesetzt.
    const tokenSecret = new secretsmanager.Secret(this, 'RunnerToken', {
      description: 'GitLab Runner Authentication Token (glrt-...), nach cdk deploy manuell setzen',
    });

    const role = new iam.Role(this, 'Role', {
      assumedBy: new iam.ServicePrincipal('ec2.amazonaws.com'),
      managedPolicies: [iam.ManagedPolicy.fromAwsManagedPolicyName('AmazonSSMManagedInstanceCore')],
    });
    tokenSecret.grantRead(role);
    // Nur die vier CDK-Bootstrap-Rollen (Standard-Qualifier), nicht jede Rolle mit Präfix cdk-.
    role.addToPolicy(
      new iam.PolicyStatement({
        actions: ['sts:AssumeRole'],
        resources: ['deploy', 'file-publishing', 'image-publishing', 'lookup'].map(
          (kind) => `arn:aws:iam::${this.account}:role/cdk-${BOOTSTRAP_QUALIFIER}-${kind}-role-${this.account}-${this.region}`,
        ),
      }),
    );

    // Image-Builds (kaniko) pushen nach ECR über die Instanzrolle.
    role.addToPolicy(new iam.PolicyStatement({ actions: ['ecr:GetAuthorizationToken'], resources: ['*'] }));
    role.addToPolicy(
      new iam.PolicyStatement({
        actions: [
          'ecr:BatchCheckLayerAvailability', 'ecr:BatchGetImage', 'ecr:GetDownloadUrlForLayer',
          'ecr:InitiateLayerUpload', 'ecr:UploadLayerPart', 'ecr:CompleteLayerUpload', 'ecr:PutImage',
        ],
        resources: [`arn:aws:ecr:${this.region}:${this.account}:repository/hypersprint-*`],
      }),
    );

    const userData = ec2.UserData.forLinux();
    userData.addCommands(
      'set -euxo pipefail',
      'dnf install -y docker git',
      'systemctl enable --now docker',
      `curl -fsSL -o /usr/local/bin/gitlab-runner https://gitlab-runner-downloads.s3.amazonaws.com/${RUNNER_VERSION}/binaries/gitlab-runner-linux-amd64`,
      `echo "${RUNNER_SHA256}  /usr/local/bin/gitlab-runner" | sha256sum -c -`,
      'chmod +x /usr/local/bin/gitlab-runner',
      'id gitlab-runner || useradd --comment GitLab-Runner --create-home gitlab-runner',
      'usermod -aG docker gitlab-runner',
      'gitlab-runner install --user=gitlab-runner --working-directory=/home/gitlab-runner',
      // Registrierung wartet, bis der Token im Secret steht (Wiederholung alle 30 s).
      `cat > /usr/local/bin/register-runner.sh <<'SCRIPT'
#!/bin/bash
set -euo pipefail
if grep -qs '\\[\\[runners\\]\\]' /etc/gitlab-runner/config.toml; then exit 0; fi
TOKEN=$(aws secretsmanager get-secret-value --region ${this.region} --secret-id ${tokenSecret.secretArn} --query SecretString --output text)
case "$TOKEN" in glrt-*) ;; *) echo "Token noch nicht gesetzt"; exit 1;; esac
gitlab-runner register --non-interactive --url ${props.gitlabUrl} --token "$TOKEN" \\
  --executor docker --docker-image node:22 --name aws-hypersprint-runner
sed -i 's/^concurrent = .*/concurrent = 2/' /etc/gitlab-runner/config.toml
systemctl restart gitlab-runner
SCRIPT`,
      'chmod +x /usr/local/bin/register-runner.sh',
      `cat > /etc/systemd/system/register-runner.service <<'UNIT'
[Unit]
Description=Register GitLab Runner
After=network-online.target docker.service
[Service]
Type=oneshot
ExecStart=/usr/local/bin/register-runner.sh
Restart=on-failure
RestartSec=30
[Install]
WantedBy=multi-user.target
UNIT`,
      'systemctl daemon-reload',
      'systemctl enable --now --no-block register-runner.service',
    );

    const instance = new ec2.Instance(this, 'Runner', {
      vpc,
      vpcSubnets: { subnetType: ec2.SubnetType.PUBLIC },
      instanceType: ec2.InstanceType.of(ec2.InstanceClass.T3, ec2.InstanceSize.MEDIUM),
      machineImage: ec2.MachineImage.latestAmazonLinux2023(),
      securityGroup,
      role,
      userData,
      associatePublicIpAddress: true,
      blockDevices: [
        {
          deviceName: '/dev/xvda',
          volume: ec2.BlockDeviceVolume.ebs(40, { volumeType: ec2.EbsDeviceVolumeType.GP3, encrypted: true }),
        },
      ],
    });
    // IMDSv2 mit Hop-Limit 2, damit Job-Container (Docker-Bridge) die Instanzrolle nutzen können.
    (instance.node.defaultChild as ec2.CfnInstance).addPropertyOverride('MetadataOptions', {
      HttpEndpoint: 'enabled',
      HttpTokens: 'required',
      HttpPutResponseHopLimit: 2,
    });

    new CfnOutput(this, 'InstanceId', { value: instance.instanceId });
    new CfnOutput(this, 'TokenSecretName', { value: tokenSecret.secretName });
    new CfnOutput(this, 'RoleArn', { value: role.roleArn });
  }
}

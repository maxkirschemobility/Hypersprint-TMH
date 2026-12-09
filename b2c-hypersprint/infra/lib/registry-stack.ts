import { CfnOutput, RemovalPolicy, Stack, StackProps } from 'aws-cdk-lib';
import * as ecr from 'aws-cdk-lib/aws-ecr';
import { Construct } from 'constructs';

/** ECR-Repository für das API-Image. Eigener Stack, damit das Repo vor dem ersten Image existiert. */
export class RegistryStack extends Stack {
  public readonly apiRepo: ecr.Repository;

  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);
    this.apiRepo = new ecr.Repository(this, 'Api', {
      repositoryName: 'hypersprint-api',
      imageScanOnPush: true,
      imageTagMutability: ecr.TagMutability.IMMUTABLE,
      removalPolicy: RemovalPolicy.DESTROY,
      emptyOnDelete: true,
      lifecycleRules: [{ maxImageCount: 10 }],
    });
    new CfnOutput(this, 'ApiRepoUri', { value: this.apiRepo.repositoryUri });
  }
}

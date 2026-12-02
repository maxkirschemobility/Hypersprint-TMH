import { Fn } from "aws-cdk-lib";
import * as ecr from "aws-cdk-lib/aws-ecr";
import type { Construct } from "constructs";

/** Imports an ECR repository from a CloudFormation export published by business-it-infrastructure. */
export function getEcrRepositoryFromExport(
  scope: Construct,
  id: string,
  exportName: string,
): ecr.IRepository {
  const repositoryName = Fn.importValue(exportName);
  const repositoryArn = Fn.sub(
    // biome-ignore lint/suspicious/noTemplateCurlyInString: CloudFormation Fn::Sub syntax
    "arn:aws:ecr:${AWS::Region}:${AWS::AccountId}:repository/${RepoName}",
    { RepoName: repositoryName },
  );
  return ecr.Repository.fromRepositoryAttributes(scope, id, {
    repositoryArn,
    repositoryName: repositoryName.toString(),
  });
}

/** References an existing ECR repository in the same account (managed outside this CDK stack). */
export function getEcrRepositoryByName(
  scope: Construct,
  id: string,
  repositoryName: string,
): ecr.IRepository {
  return ecr.Repository.fromRepositoryName(scope, id, repositoryName);
}

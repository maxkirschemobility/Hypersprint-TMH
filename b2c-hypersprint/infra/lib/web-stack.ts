import { CfnOutput, Duration, RemovalPolicy, Stack, StackProps } from 'aws-cdk-lib';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3deploy from 'aws-cdk-lib/aws-s3-deployment';
import { Construct } from 'constructs';
import { ORIGIN_HEADER } from './api-stack';
import { basicAuthFunctionCode } from './basic-auth';

export interface WebApiProps {
  /** DNS-Name des ALB aus ApiStack. */
  albDnsName: string;
  /** Wert für den Geheim-Header, den der ALB erwartet. */
  originSecret: string;
}

export interface WebStackProps extends StackProps {
  api?: WebApiProps;
  /** Verzeichnis mit dem statischen Export der Web-App (apps/web/out). */
  siteAssetPath: string;
  username: string;
  password: string;
}

export class WebStack extends Stack {
  constructor(scope: Construct, id: string, props: WebStackProps) {
    super(scope, id, props);

    if (props.password.length < 8) {
      throw new Error('WEB_PASSWORD muss mindestens 8 Zeichen lang sein.');
    }

    const bucket = new s3.Bucket(this, 'Site', {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      removalPolicy: RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    const auth = new cloudfront.Function(this, 'BasicAuth', {
      runtime: cloudfront.FunctionRuntime.JS_2_0,
      code: cloudfront.FunctionCode.fromInline(basicAuthFunctionCode(props.username, props.password)),
    });

    // Eigene Origin-Request-Policy: leitet den Authorization-Header (Basic-Auth-Zugangsdaten) NICHT
    // an den ALB weiter, denn CloudFront → ALB läuft ohne Domain/Zertifikat über HTTP.
    const apiOriginRequestPolicy = new cloudfront.OriginRequestPolicy(this, 'ApiOriginRequest', {
      headerBehavior: cloudfront.OriginRequestHeaderBehavior.allowList('Content-Type', 'Accept', 'Accept-Language'),
      queryStringBehavior: cloudfront.OriginRequestQueryStringBehavior.all(),
      cookieBehavior: cloudfront.OriginRequestCookieBehavior.none(),
    });

    const distribution = new cloudfront.Distribution(this, 'Cdn', {
      defaultRootObject: 'index.html',
      defaultBehavior: {
        origin: origins.S3BucketOrigin.withOriginAccessControl(bucket),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        functionAssociations: [
          { function: auth, eventType: cloudfront.FunctionEventType.VIEWER_REQUEST },
        ],
      },
      additionalBehaviors: props.api
        ? {
            '/api/*': {
              origin: new origins.HttpOrigin(props.api.albDnsName, {
                protocolPolicy: cloudfront.OriginProtocolPolicy.HTTP_ONLY,
                readTimeout: Duration.seconds(60),
                customHeaders: { [ORIGIN_HEADER]: props.api.originSecret },
              }),
              viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.HTTPS_ONLY,
              allowedMethods: cloudfront.AllowedMethods.ALLOW_ALL,
              cachePolicy: cloudfront.CachePolicy.CACHING_DISABLED,
              originRequestPolicy: apiOriginRequestPolicy,
              functionAssociations: [
                { function: auth, eventType: cloudfront.FunctionEventType.VIEWER_REQUEST },
              ],
            },
          }
        : undefined,
      errorResponses: [403, 404].map((httpStatus) => ({
        httpStatus,
        responseHttpStatus: 404,
        responsePagePath: '/404.html',
        ttl: Duration.seconds(10),
      })),
    });

    new s3deploy.BucketDeployment(this, 'Deploy', {
      sources: [s3deploy.Source.asset(props.siteAssetPath)],
      destinationBucket: bucket,
      distribution,
      distributionPaths: ['/*'],
    });

    new CfnOutput(this, 'Url', { value: `https://${distribution.distributionDomainName}` });
  }
}

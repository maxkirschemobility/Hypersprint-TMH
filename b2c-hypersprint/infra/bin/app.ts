import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { App } from 'aws-cdk-lib';
import { ApiStack } from '../lib/api-stack';
import { RegistryStack } from '../lib/registry-stack';
import { RunnerStack } from '../lib/runner-stack';
import { WebStack } from '../lib/web-stack';

const app = new App();
const env = { account: process.env.CDK_DEFAULT_ACCOUNT, region: 'eu-central-1' };

new RunnerStack(app, 'RunnerStack', {
  env,
  gitlabUrl: process.env.GITLAB_URL ?? 'https://iteragit.iteratec.de',
});

const registry = new RegistryStack(app, 'RegistryStack', { env });

// Die API braucht ein gebautes Image: -c imageTag=<tag> (Pipeline: Commit-SHA).
const imageTag = app.node.tryGetContext('imageTag') as string | undefined;
const password = process.env.WEB_PASSWORD;
const api =
  imageTag && password
    ? new ApiStack(app, 'ApiStack', { env, repository: registry.apiRepo, imageTag })
    : undefined;
if (!api) console.warn('ApiStack übersprungen: -c imageTag=... und WEB_PASSWORD nötig.');

// Die Web-App braucht Passwort und gebauten Export; ohne beides entfällt der Stack.
const siteAssetPath = resolve(__dirname, '../../apps/web/out');
if (password && existsSync(siteAssetPath)) {
  new WebStack(app, 'WebStack', {
    env,
    siteAssetPath,
    username: process.env.WEB_USERNAME ?? 'tmhe',
    password,
    api: api ? { albDnsName: api.albDnsName, originSecret: api.originSecret } : undefined,
  });
} else {
  console.warn('WebStack übersprungen: WEB_PASSWORD fehlt oder apps/web/out existiert nicht (npm run build:web).');
}

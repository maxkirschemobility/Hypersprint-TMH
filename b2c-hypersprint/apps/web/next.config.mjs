import { mkdirSync, writeFileSync } from 'node:fs';

/** Version des Builds: in der Pipeline der Commit, lokal „dev“ (dann kein Neu-laden-Hinweis). */
const version = process.env.CI_COMMIT_SHORT_SHA ?? process.env.BUILD_TAG ?? 'dev';
mkdirSync(new URL('./public', import.meta.url), { recursive: true });
writeFileSync(new URL('./public/version.json', import.meta.url), `${JSON.stringify({ version })}\n`);

/** Statischer Export: wird nach S3 + CloudFront ausgeliefert. */
export default {
  output: 'export',
  trailingSlash: true,
  env: { NEXT_PUBLIC_VERSION: version },
};

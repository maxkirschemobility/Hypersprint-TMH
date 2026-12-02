import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  buildSite,
  DEFAULT_BASE_URL,
  noindexMap,
  resolveBaseUrl,
  robotsTxt,
  sitemapXml,
} from "../scripts/lib/build-site.js";
import { bustAssetCaches } from "../scripts/lib/cache-bust.js";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, "..");
const fixtures = join(here, "fixtures", "validate");

const scratch: string[] = [];
after(() => {
  for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
});

function scratchDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "lp-build-"));
  scratch.push(dir);
  return dir;
}

function options(baseUrl = DEFAULT_BASE_URL) {
  const dir = scratchDir();
  return {
    rootAbs: repoRoot,
    outDirAbs: join(dir, "dist"),
    nginxOutDirAbs: join(dir, "dist-nginx"),
    baseUrl,
  };
}

describe("build: layout", () => {
  it("maps pages, design system and generated files to the URL layout", async () => {
    const opts = options();
    const result = await buildSite(opts);
    const out = (path: string) => join(opts.outDirAbs, path);

    assert.ok(existsSync(out("example-single/index.html")));
    assert.ok(existsSync(out("example-folder/index.html")));
    assert.ok(existsSync(out("example-folder/style.css")));
    assert.ok(existsSync(out("example-folder/images/logo.svg")));
    assert.ok(existsSync(out("_design-system/consent.js")));
    assert.ok(existsSync(out("_design-system/tokens.css")));
    assert.ok(existsSync(out("_design-system/components.css")));
    assert.ok(existsSync(out("favicon.ico")));
    assert.ok(existsSync(out("robots.txt")));
    assert.ok(existsSync(out("sitemap.xml")));
    assert.ok(existsSync(out("_errors/404.html")));
    assert.ok(existsSync(join(opts.nginxOutDirAbs, "noindex-map.conf")));
    assert.ok(!existsSync(out("pages")), "pages/ is not copied as a folder");
    assert.ok(result.totalBytes > 0);
  });

  it("lists only index pages in sitemap.xml", async () => {
    const opts = options();
    const result = await buildSite(opts);
    const sitemap = readFileSync(join(opts.outDirAbs, "sitemap.xml"), "utf8");
    assert.deepEqual(result.indexPages, ["example-single"]);
    assert.ok(result.noindexPages.includes("example-folder"));
    assert.ok(result.noindexPages.includes("eyondmitgoe"));
    assert.ok(sitemap.includes("https://go.mobilityhouse.com/example-single/"));
    assert.ok(!sitemap.includes("example-folder"));
    assert.ok(!sitemap.includes("eyondmitgoe"));
  });

  it("generates an nginx map for noindex pages only", async () => {
    const opts = options();
    await buildSite(opts);
    const map = readFileSync(join(opts.nginxOutDirAbs, "noindex-map.conf"), "utf8");
    assert.match(map, /example-folder/);
    assert.match(map, /eyondmitgoe/);
    assert.match(map, /~\^\/\([^)]+\)\(\/\|\$\) 1;/);
    assert.ok(!map.includes("example-single"));
  });

  it("gives the 404 page noindex, the footer partial and consent", async () => {
    const opts = options();
    await buildSite(opts);
    const page = readFileSync(join(opts.outDirAbs, "_errors/404.html"), "utf8");
    assert.match(page, /<meta name="robots" content="noindex, nofollow">/);
    assert.match(page, /data-lp-cookie-settings/);
    assert.match(page, /\/_design-system\/consent\.js/);
  });

  it("uses the base URL in robots.txt and the sitemap", async () => {
    const opts = options("https://landing-pages.beta-new.webpresence.tmh.cloud");
    await buildSite(opts);
    const robots = readFileSync(join(opts.outDirAbs, "robots.txt"), "utf8");
    const sitemap = readFileSync(join(opts.outDirAbs, "sitemap.xml"), "utf8");
    assert.ok(
      robots.includes(
        "Sitemap: https://landing-pages.beta-new.webpresence.tmh.cloud/sitemap.xml",
      ),
    );
    assert.ok(
      sitemap.includes(
        "https://landing-pages.beta-new.webpresence.tmh.cloud/example-single/",
      ),
    );
  });
});

describe("build: size thresholds", () => {
  it("warns above the warning threshold", async () => {
    const result = await buildSite({ ...options(), sizeWarnBytes: 1 });
    assert.equal(result.warnings.length, 1);
  });

  it("fails above the build limit", async () => {
    await assert.rejects(buildSite({ ...options(), sizeFailBytes: 1 }), /build limit/);
  });

  it("does not warn below the thresholds", async () => {
    const result = await buildSite(options());
    assert.deepEqual(result.warnings, []);
  });
});

describe("build: refusal", () => {
  it("refuses to build a site that fails validation", async () => {
    const opts = options();
    await assert.rejects(
      buildSite({ ...opts, rootAbs: join(fixtures, "script-src") }),
      /validation error/,
    );
  });
});

describe("build: helpers", () => {
  it("defaults the base URL to the production host", () => {
    assert.equal(resolveBaseUrl({}), "https://go.mobilityhouse.com");
    assert.equal(DEFAULT_BASE_URL, "https://go.mobilityhouse.com");
  });

  it("reads LANDING_PAGES_BASE_URL and strips trailing slashes", () => {
    assert.equal(
      resolveBaseUrl({
        LANDING_PAGES_BASE_URL:
          "https://landing-pages.beta-new.webpresence.tmh.cloud//",
      }),
      "https://landing-pages.beta-new.webpresence.tmh.cloud",
    );
  });

  it("rejects non-http base URLs", () => {
    assert.throws(() => resolveBaseUrl({ LANDING_PAGES_BASE_URL: "ftp://x.test" }));
  });

  it("renders robots.txt and sitemap.xml", () => {
    assert.match(
      robotsTxt("https://x.test"),
      /Sitemap: https:\/\/x\.test\/sitemap\.xml/,
    );
    assert.match(
      sitemapXml(["a", "b"], "https://x.test"),
      /<loc>https:\/\/x\.test\/a\/<\/loc>[\s\S]*<loc>https:\/\/x\.test\/b\/<\/loc>/,
    );
    assert.doesNotMatch(sitemapXml([], "https://x.test"), /<url>/);
  });

  it("renders a noindex map with no rule when nothing is noindex", () => {
    const map = noindexMap([]);
    assert.match(map, /default 0;/);
    assert.doesNotMatch(map, /~\^/);
  });
});

describe("build: cache busting", () => {
  it("appends content hashes to built HTML, CSS, font, image and consent references", async () => {
    const opts = options();
    await buildSite(opts);

    const singleHtml = readFileSync(
      join(opts.outDirAbs, "example-single/index.html"),
      "utf8",
    );
    assert.match(singleHtml, /href="\/_design-system\/tokens\.css\?v=[0-9a-f]{8}"/);
    assert.match(singleHtml, /href="\/_design-system\/base\.css\?v=[0-9a-f]{8}"/);
    assert.match(singleHtml, /href="\/_design-system\/components\.css\?v=[0-9a-f]{8}"/);
    assert.match(singleHtml, /src="\/_design-system\/consent\.js\?v=[0-9a-f]{8}"/);
    assert.ok(
      singleHtml.includes('src="https://ui-sdk.dev/web@0.js"'),
      "external ui-sdk script stays untouched",
    );
    assert.ok(singleHtml.includes('href="#top"'), "fragment links stay untouched");
    assert.ok(
      singleHtml.includes('href="https://example.invalid/impressum"'),
      "external links stay untouched",
    );

    const folderHtml = readFileSync(
      join(opts.outDirAbs, "example-folder/index.html"),
      "utf8",
    );
    assert.match(folderHtml, /href="style\.css\?v=[0-9a-f]{8}"/);
    assert.match(folderHtml, /src="images\/logo\.svg\?v=[0-9a-f]{8}"/);

    const tokensCss = readFileSync(
      join(opts.outDirAbs, "_design-system/tokens.css"),
      "utf8",
    );
    assert.match(tokensCss, /url\("fonts\/inter-semibold\.woff2\?v=[0-9a-f]{8}"\)/);

    const consentJs = readFileSync(
      join(opts.outDirAbs, "_design-system/consent.js"),
      "utf8",
    );
    assert.match(consentJs, /"\/_design-system\/analytics\.js\?v=[0-9a-f]{8}"/);

    const notFound = readFileSync(join(opts.outDirAbs, "_errors/404.html"), "utf8");
    assert.match(notFound, /href="\/_design-system\/tokens\.css\?v=[0-9a-f]{8}"/);
    assert.match(notFound, /src="\/_design-system\/consent\.js\?v=[0-9a-f]{8}"/);
  });

  it("cascades leaf asset changes up into CSS and HTML hashes", () => {
    const makeFixture = (fontBytes: string): string => {
      const dir = scratchDir();
      mkdirSync(join(dir, "fonts"), { recursive: true });
      writeFileSync(join(dir, "fonts/app.woff2"), fontBytes);
      writeFileSync(
        join(dir, "style.css"),
        '/* url("fonts/app.woff2") */\n@font-face { src: url("fonts/app.woff2"); }\n',
      );
      writeFileSync(
        join(dir, "index.html"),
        '<!doctype html><link rel="stylesheet" href="style.css"><img srcset="fonts/app.woff2 1x, https://cdn.example/a.png 2x"><svg><use href="fonts/app.woff2#id"></use></svg><style>.a{background:url(fonts/app.woff2)}</style><div style="background:url(\'fonts/app.woff2\')"></div><link rel="stylesheet" href="style.css?mode=print">',
      );
      bustAssetCaches(dir);
      return dir;
    };

    const dirA = makeFixture("font-v1");
    const dirB = makeFixture("font-v2");

    const cssA = readFileSync(join(dirA, "style.css"), "utf8");
    const cssB = readFileSync(join(dirB, "style.css"), "utf8");
    assert.ok(
      cssA.startsWith('/* url("fonts/app.woff2") */'),
      "CSS comments stay untouched",
    );
    assert.notEqual(cssA, cssB);

    const htmlA = readFileSync(join(dirA, "index.html"), "utf8");
    const htmlB = readFileSync(join(dirB, "index.html"), "utf8");
    assert.notEqual(htmlA, htmlB);
    assert.match(
      htmlA,
      /srcset="fonts\/app\.woff2\?v=[0-9a-f]{8} 1x, https:\/\/cdn\.example\/a\.png 2x"/,
    );
    assert.match(htmlA, /href="fonts\/app\.woff2\?v=[0-9a-f]{8}#id"/);
    assert.match(
      htmlA,
      /<style>\.a\{background:url\(fonts\/app\.woff2\?v=[0-9a-f]{8}\)\}<\/style>/,
    );
    assert.match(htmlA, /style="background:url\('fonts\/app\.woff2\?v=[0-9a-f]{8}'\)"/);
    assert.match(htmlA, /href="style\.css\?mode=print&amp;v=[0-9a-f]{8}"/);
  });

  it("handles cyclic CSS @import without looping infinitely", () => {
    const dir = scratchDir();
    writeFileSync(join(dir, "a.css"), '@import "b.css";\n');
    writeFileSync(join(dir, "b.css"), '@import "a.css";\n');
    bustAssetCaches(dir);
    assert.match(
      readFileSync(join(dir, "a.css"), "utf8"),
      /@import "b\.css\?v=[0-9a-f]{8}";/,
    );
    assert.match(
      readFileSync(join(dir, "b.css"), "utf8"),
      /@import "a\.css\?v=[0-9a-f]{8}";/,
    );
  });
});

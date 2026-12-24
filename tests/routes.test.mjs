import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const port = 3101;
const baseUrl = `http://127.0.0.1:${port}`;
let server;

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/`);
      if (response.ok) return;
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error("Next.js test server did not become ready");
}

before(async () => {
  server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "dev", "-p", String(port)],
    { stdio: "ignore", shell: false },
  );
  await waitForServer();
});

after(() => {
  server?.kill("SIGTERM");
});

test("important public and demo routes render successfully", async () => {
  for (const route of [
    "/",
    "/academy",
    "/homecare",
    "/about",
    "/login",
    "/register",
    "/privacy",
    "/terms",
    "/contact",
  ]) {
    const response = await fetch(`${baseUrl}${route}`);
    assert.equal(response.status, 200, `${route} should return 200`);
  }
});

test("navigation links and page titles are present", async () => {
  const home = await fetch(`${baseUrl}/`);
  const html = await home.text();
  for (const route of ["/academy", "/homecare", "/about", "/login", "/register"]) {
    assert.match(html, new RegExp(`href="${route}"`));
  }
  assert.match(html, /CareLink Santé/);
});

test("robots and sitemap expose only appropriate public routes", async () => {
  const robotsResponse = await fetch(`${baseUrl}/robots.txt`);
  const robots = await robotsResponse.text();
  assert.match(robots, /\/login/);
  assert.match(robots, /\/register/);

  const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemap = await sitemapResponse.text();
  assert.match(sitemap, /<loc>/);
  assert.doesNotMatch(sitemap, /\/login</);
  assert.doesNotMatch(sitemap, /\/register</);
});

test("account routes remain excluded from indexing", async () => {
  for (const route of ["/login", "/register"]) {
    const response = await fetch(`${baseUrl}${route}`);
    const html = await response.text();
    assert.match(html, /noindex/);
  }
});

test("rendered public pages have titles, canonical URLs and one H1", async () => {
  for (const route of [
    "/",
    "/academy",
    "/homecare",
    "/about",
    "/privacy",
    "/terms",
    "/contact",
  ]) {
    const response = await fetch(`${baseUrl}${route}`);
    const html = await response.text();
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /rel="canonical"/);
    assert.equal(
      (html.match(/<h1(?:\s[^>]*)?>/g) ?? []).length,
      1,
      `${route} should contain exactly one H1`,
    );
  }
});

test("known internal links resolve to existing application routes", async () => {
  const knownRoutes = new Set([
    "/",
    "/academy",
    "/homecare",
    "/about",
    "/login",
    "/register",
    "/privacy",
    "/terms",
    "/contact",
  ]);

  for (const route of ["/", "/academy", "/homecare", "/about", "/login", "/register"]) {
    const response = await fetch(`${baseUrl}${route}`);
    const html = await response.text();
    const hrefs = [...html.matchAll(/href="([^"#]+)"/g)].map((match) => match[1]);

    for (const href of hrefs) {
      const pathname = href.split("?")[0];
      if (
        pathname.startsWith("/") &&
        !pathname.startsWith("/_next/") &&
        pathname !== "/favicon.ico"
      ) {
        assert.ok(
          knownRoutes.has(pathname),
          `${route} contains unknown link ${href}`,
        );
      }
    }
  }
});

test("skip link is present and targets the main content wrapper", async () => {
  for (const route of [
    "/",
    "/academy",
    "/homecare",
    "/about",
    "/login",
    "/register",
    "/privacy",
    "/terms",
    "/contact",
  ]) {
    const response = await fetch(`${baseUrl}${route}`);
    const html = await response.text();
    assert.match(html, /href="#main-content"/, `${route} should include the skip link`);
    assert.match(html, /id="main-content"/, `${route} should include the main-content anchor`);
  }
});

test("baseline security headers are present", async () => {
  const response = await fetch(`${baseUrl}/`);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(
    response.headers.get("permissions-policy"),
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  );
});

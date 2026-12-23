import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8"));
const notFoundPage = readFileSync(new URL("../public/404.html", import.meta.url), "utf8");

test("Cloudflare serves the branded 404 page for unknown static asset routes", () => {
  assert.equal(config.assets?.not_found_handling, "404-page");
  assert.match(notFoundPage, /<title>[^<]*Helmology[^<]*<\/title>/i);
});

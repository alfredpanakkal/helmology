import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const homepage = readFileSync(
  new URL("../src/pages/Home.tsx", import.meta.url),
  "utf8",
);

test("homepage hero metrics communicate concrete product facts", () => {
  assert.match(homepage, /NAVAREA regions covered/);
  assert.match(homepage, /Live applications/);
  assert.doesNotMatch(
    homepage,
    /Independent product series/,
    "the hero should not spend a metric slot repeating that Helmology is one product series",
  );
});

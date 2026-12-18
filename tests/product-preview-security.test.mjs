import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../src/components/ProductPreview.tsx", import.meta.url),
  "utf8",
);

test("embedded product previews restrict top-level navigation", () => {
  const start = source.indexOf("<iframe");
  const end = source.indexOf("/>", start);
  const iframe = start >= 0 && end >= start ? source.slice(start, end + 2) : "";
  assert.ok(iframe, "product preview iframe must exist");
  assert.match(
    iframe,
    /sandbox="allow-scripts allow-same-origin allow-forms"/,
    "product preview must keep required app behavior without allowing top-level navigation",
  );
});

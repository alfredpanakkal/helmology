import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../public/404.html", import.meta.url), "utf8");

function readToken(block, name) {
  const match = block.match(new RegExp(`--${name}:(#[0-9a-fA-F]{6})`));
  assert.ok(match, `missing --${name} theme token`);
  return match[1];
}

function luminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map((value) => parseInt(value, 16) / 255);
  const linear = channels.map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

test("404 primary action meets WCAG AA contrast in light and dark themes", () => {
  const lightBlock = html.match(/:root\{([^}]+)\}/)?.[1];
  const darkBlock = html.match(/:root\.dark\{([^}]+)\}/)?.[1];
  const systemDarkBlock = html.match(/@media\(prefers-color-scheme:dark\)\{:root:not\(\.light\):not\(\.dark\)\{([^}]+)\}\}/)?.[1];
  const primaryRule = html.match(/\.action\.primary\{([^}]+)\}/)?.[1];

  assert.ok(lightBlock, "missing light theme tokens");
  assert.ok(darkBlock, "missing explicit dark theme tokens");
  assert.ok(systemDarkBlock, "missing system dark theme tokens");
  assert.ok(primaryRule, "missing primary action styles");

  const foregroundValue = primaryRule.match(/(?:^|;)color:([^;]+)/)?.[1];
  assert.ok(foregroundValue, "primary action must declare a text color");

  assert.equal(readToken(systemDarkBlock, "accent"), readToken(darkBlock, "accent"));
  assert.equal(readToken(systemDarkBlock, "accent-ink"), readToken(darkBlock, "accent-ink"));

  for (const [theme, block] of [["light", lightBlock], ["dark", darkBlock]]) {
    const foreground = foregroundValue.startsWith("var(--")
      ? readToken(block, foregroundValue.slice(6, -1))
      : foregroundValue;
    const background = readToken(block, "accent");
    const ratio = contrastRatio(foreground, background);
    assert.ok(ratio >= 4.5, `${theme} primary action contrast is ${ratio.toFixed(2)}:1`);
  }
});

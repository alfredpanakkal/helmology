import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const cssPath = fileURLToPath(new URL("../src/index.css", import.meta.url));
const css = readFileSync(cssPath, "utf8");

function extractVariables(selector) {
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`(?:^|\\n)${escapedSelector}\\s*\\{([\\s\\S]*?)\\n\\}`));

  if (!match) {
    throw new Error(`Could not find the ${selector} theme token block in src/index.css`);
  }

  return match[1];
}

function readHexColor(block, token, theme) {
  const match = block.match(new RegExp(`--${token}:\\s*(#[0-9a-fA-F]{6})\\s*;`));

  if (!match) {
    throw new Error(`Missing hex token --${token} in the ${theme} theme`);
  }

  return match[1];
}

function luminance(hex) {
  const channels = hex
    .slice(1)
    .match(/.{2}/g)
    .map((channel) => parseInt(channel, 16) / 255)
    .map((value) =>
      value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
    );

  return (
    0.2126 * channels[0] +
    0.7152 * channels[1] +
    0.0722 * channels[2]
  );
}

function contrastRatio(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort(
    (a, b) => b - a,
  );

  return (values[0] + 0.05) / (values[1] + 0.05);
}

const checks = [
  ["body text / background", "foreground", "background", 4.5],
  ["muted text / background", "muted-foreground", "background", 4.5],
  ["muted text / card", "muted-foreground", "card", 4.5],
  ["muted text / secondary", "muted-foreground", "secondary", 4.5],
  ["accent text / background", "accent-foreground", "background", 4.5],
  ["accent text / accent", "accent-foreground", "accent", 4.5],
  ["primary button text", "primary-foreground", "primary", 4.5],
  ["secondary button text", "secondary-foreground", "secondary", 4.5],
  ["warning text / background", "warning", "background", 4.5],
  ["destructive text / background", "destructive", "background", 4.5],
  ["input boundary / card", "input", "card", 3],
  ["focus ring / card", "ring", "card", 3],
];

const themes = [
  { name: "light", block: extractVariables(":root") },
  { name: "dark", block: extractVariables(".dark") },
];

const failures = [];

for (const theme of themes) {
  for (const [label, foregroundToken, backgroundToken, minimum] of checks) {
    const foreground = readHexColor(theme.block, foregroundToken, theme.name);
    const background = readHexColor(theme.block, backgroundToken, theme.name);
    const ratio = contrastRatio(foreground, background);
    const passed = ratio >= minimum;

    console.log(
      `[${passed ? "PASS" : "FAIL"}] ${theme.name}: ${label} ${ratio.toFixed(2)}:1 (minimum ${minimum}:1)`,
    );

    if (!passed) {
      failures.push(`${theme.name} — ${label}: ${ratio.toFixed(2)}:1`);
    }
  }
}

if (failures.length > 0) {
  console.error("\\nContrast checks failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`\\nAll ${themes.length * checks.length} light/dark contrast checks passed.`);
}

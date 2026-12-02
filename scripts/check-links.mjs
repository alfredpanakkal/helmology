import { readFileSync } from "node:fs";

const routes = new Map([
  ["/", "index.html"],
  ["/apps", "apps.html"],
  ["/about", "about.html"],
  ["/disclaimer", "disclaimer.html"],
  ["/favicon.svg", "favicon.svg"],
  ["/manifest.webmanifest", "manifest.webmanifest"],
  ["/robots.txt", "public/robots.txt"],
  ["/sitemap.xml", "public/sitemap.xml"],
]);

const sourceFiles = [
  "src/App.tsx",
  "src/pages/Home.tsx",
  "src/pages/Apps.tsx",
  "src/pages/About.tsx",
  "src/pages/Disclaimer.tsx",
  "index.html",
  "apps.html",
  "about.html",
  "disclaimer.html",
  "public/404.html",
];

const failures = [];

for (const file of sourceFiles) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/href=["'](\/[^"']*)["']/g)) {
    const href = match[1].split(/[?#]/, 1)[0].replace(/\/$/, "") || "/";
    const target = routes.get(href);
    if (!target) {
      failures.push(`${file}: unmapped internal link ${match[1]}`);
      continue;
    }
    try {
      readFileSync(target);
    } catch {
      failures.push(`${file}: missing target ${target} for ${match[1]}`);
    }
  }
}

const catalogue = readFileSync("src/data/apps.ts", "utf8");
for (const match of catalogue.matchAll(/href:\s*"([^"]+)"/g)) {
  try {
    if (new URL(match[1]).protocol !== "https:") {
      failures.push(`Application URL must use HTTPS: ${match[1]}`);
    }
  } catch {
    failures.push(`Invalid application URL: ${match[1]}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Internal route targets and application HTTPS URLs are valid.");

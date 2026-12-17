import { readFileSync } from "node:fs";

const routes = new Map([
  ["/", "index.html"],
  ["/apps", "apps.html"],
  ["/about", "about.html"],
  ["/disclaimer", "disclaimer.html"],
  ["/favicon.svg", "public/favicon.svg"],
  ["/manifest.webmanifest", "public/manifest.webmanifest"],
  ["/robots.txt", "public/robots.txt"],
  ["/sitemap.xml", "public/sitemap.xml"],
  ["/llms.txt", "public/llms.txt"],
  ["/og-image.png", "public/og-image.png"],
  ["/assets/moments/moments.js", "public/assets/moments/moments.js"],
  ["/assets/moments/lib.js", "public/assets/moments/lib.js"],
  ["/assets/moments/word-highlight/moment.js", "public/assets/moments/word-highlight/moment.js"],
  ["/assets/moments/liquid-type/moment.js", "public/assets/moments/liquid-type/moment.js"],
  ["/assets/moments/letters-assemble/moment.js", "public/assets/moments/letters-assemble/moment.js"],
]);

const sourceFiles = [
  "src/App.tsx",
  "src/components/InfoSheet.tsx",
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
  for (const match of source.matchAll(/href=["'](\/(?!\/)[^"']*)["']/g)) {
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
for (const match of catalogue.matchAll(/\b(?:href|previewHref):\s*"([^"]+)"/g)) {
  try {
    if (new URL(match[1]).protocol !== "https:") {
      failures.push(`Application URL must use HTTPS: ${match[1]}`);
    }
  } catch {
    failures.push(`Invalid application URL: ${match[1]}`);
  }
}

const expectedImage = "https://helmology.com/og-image.png";
const indexablePages = [
  ["index.html", "https://helmology.com/"],
  ["apps.html", "https://helmology.com/apps"],
  ["about.html", "https://helmology.com/about"],
];

for (const [file, canonical] of indexablePages) {
  const html = readFileSync(file, "utf8");
  if (!html.includes(`<link rel="canonical" href="${canonical}" />`)) {
    failures.push(`${file}: missing or incorrect canonical URL`);
  }
  if (!html.includes(`<meta property="og:image" content="${expectedImage}" />`)) {
    failures.push(`${file}: missing Open Graph image`);
  }
  if (!html.includes(`<meta name="twitter:image" content="${expectedImage}" />`)) {
    failures.push(`${file}: missing Twitter image`);
  }
}

const image = readFileSync("public/og-image.png");
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
if (!image.subarray(0, 8).equals(pngSignature)) {
  failures.push("public/og-image.png: invalid PNG signature");
} else {
  const width = image.readUInt32BE(16);
  const height = image.readUInt32BE(20);
  if (width !== 1200 || height !== 630) {
    failures.push(`public/og-image.png: expected 1200x630, received ${width}x${height}`);
  }
}

const robots = readFileSync("public/robots.txt", "utf8");
if (!/^User-agent:\s*\*/m.test(robots) || !/^Allow:\s*\/$/m.test(robots)) {
  failures.push("public/robots.txt: expected a global allow rule");
}
if (!robots.includes("Sitemap: https://helmology.com/sitemap.xml")) {
  failures.push("public/robots.txt: sitemap declaration is missing");
}

const sitemap = readFileSync("public/sitemap.xml", "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const expectedSitemapUrls = indexablePages.map(([, url]) => url).sort();
if (!sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')) {
  failures.push("public/sitemap.xml: missing sitemap namespace");
}
if (sitemapUrls.length !== expectedSitemapUrls.length ||
    [...sitemapUrls].sort().some((url, index) => url !== expectedSitemapUrls[index])) {
  failures.push("public/sitemap.xml: URLs must exactly match the canonical indexable pages");
}
if (sitemap.includes("https://helmology.com/disclaimer")) {
  failures.push("public/sitemap.xml: noindex Disclaimer must not be listed");
}

const llms = readFileSync("public/llms.txt", "utf8");
if (!llms.startsWith("# Helmology\n")) {
  failures.push("public/llms.txt: expected a plain-text Markdown document with a Helmology heading");
}
for (const requiredUrl of [
  "https://helmology.com/",
  "https://helmology.com/apps",
  "https://helmology.com/about",
  "https://navarea.helmology.com/",
  "https://ports.helmology.com/",
  "https://almanac.helmology.com/",
  "https://seatime.helmology.com/",
  "https://pomodoro.helmology.com/",\n  "https://tools.helmology.com/",
]) {
  if (!llms.includes(requiredUrl)) {
    failures.push(`public/llms.txt: missing public URL ${requiredUrl}`);
  }
}
if (llms.includes("https://helmology.com/disclaimer")) {
  failures.push("public/llms.txt: do not promote the noindex Disclaimer as a discovery page");
}

const momentPages = [
  ["index.html", "src/pages/Home.tsx", "liquid-type", 'data-moment="liquid-type"'],
  ["apps.html", "src/pages/Apps.tsx", "word-highlight", "WordHighlight"],
  ["about.html", "src/pages/About.tsx", "word-highlight", "WordHighlight"],
  ["disclaimer.html", "src/pages/Disclaimer.tsx", "letters-assemble", 'data-moment="letters-assemble"'],
];

for (const [htmlFile, sourceFile, moment, marker] of momentPages) {
  const html = readFileSync(htmlFile, "utf8");
  const source = readFileSync(sourceFile, "utf8");
  if (!/<html\b[^>]*\bdata-type="software"/.test(html)) {
    failures.push(`${htmlFile}: missing Taste Skill data-type metadata`);
  }
  if (!html.includes('<meta name="page-type" content="software" />')) {
    failures.push(`${htmlFile}: missing page-type metadata`);
  }
  if (!html.includes('<meta name="site-kind" content="software" />')) {
    failures.push(`${htmlFile}: missing site-kind metadata`);
  }
  for (const preload of [
    "/assets/moments/moments.js",
    "/assets/moments/lib.js",
    `/assets/moments/${moment}/moment.js`,
  ]) {
    if (!html.includes(`<link rel="modulepreload" href="${preload}" />`)) {
      failures.push(`${htmlFile}: missing modulepreload for ${preload}`);
    }
  }
  if (!html.includes("classList.add('mo-js')") || !html.includes("classList.add('mo-safe')")) {
    failures.push(`${htmlFile}: missing moment-safe pre-paint fallback`);
  }
  if (!source.includes(marker)) {
    failures.push(`${sourceFile}: missing assigned ${moment} moment`);
  }
}

const momentAssets = [
  "moments.js", "lib.js",
  "word-highlight/moment.js", "word-highlight/moment.css", "word-highlight/meta.json",
  "liquid-type/moment.js", "liquid-type/moment.css", "liquid-type/meta.json",
  "letters-assemble/moment.js", "letters-assemble/moment.css", "letters-assemble/meta.json",
  "LICENSE",
];
for (const asset of momentAssets) {
  try {
    readFileSync(`public/assets/moments/${asset}`);
  } catch {
    failures.push(`Missing official Taste Skill moment asset: public/assets/moments/${asset}`);
  }
}

const wordMoment = readFileSync("src/components/WordHighlight.tsx", "utf8");
if (!wordMoment.includes('data-moment="word-highlight"')) {
  failures.push("WordHighlight component: missing official word-highlight host");
}
const appShell = readFileSync("src/App.tsx", "utf8");
if (!appShell.includes('loader.src = "/assets/moments/moments.js"')) {
  failures.push("App shell: official moment loader is not mounted after React render");
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Internal routes, application URLs, SEO metadata, social image, robots, sitemap and llms.txt policy are valid.");

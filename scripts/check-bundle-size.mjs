import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const assetsDirectory = "dist/assets";
const budgets = {
  javascriptGzip: 150 * 1024,
  cssGzip: 30 * 1024,
  fontsRaw: 150 * 1024,
};

function collectFiles(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    return statSync(path).isDirectory() ? collectFiles(path) : [path];
  });
}

function totalSize(files, measure) {
  return files.reduce((total, file) => total + measure(file), 0);
}

function formatSize(bytes) {
  return `${(bytes / 1024).toFixed(2)} KB`;
}

if (!existsSync(assetsDirectory) || !statSync(assetsDirectory).isDirectory()) {
  throw new Error("Production build output is missing. Run npm run build first.");
}

const files = collectFiles(assetsDirectory);
const javascript = files.filter((file) => file.endsWith(".js"));
const stylesheets = files.filter((file) => file.endsWith(".css"));
const fonts = files.filter((file) => /\.(woff2?|ttf|otf)$/i.test(file));

if (javascript.length === 0 || stylesheets.length === 0) {
  throw new Error("Expected JavaScript and CSS assets in dist/assets.");
}

const javascriptGzip = totalSize(javascript, (file) =>
  gzipSync(readFileSync(file)).byteLength,
);
const cssGzip = totalSize(stylesheets, (file) =>
  gzipSync(readFileSync(file)).byteLength,
);
const fontsRaw = totalSize(fonts, (file) => statSync(file).size);


console.log(`JavaScript (gzip): ${formatSize(javascriptGzip)} / ${formatSize(budgets.javascriptGzip)}`);
console.log(`CSS (gzip): ${formatSize(cssGzip)} / ${formatSize(budgets.cssGzip)}`);
console.log(`Fonts (raw): ${formatSize(fontsRaw)} / ${formatSize(budgets.fontsRaw)}`);

const failures = [];
if (javascriptGzip > budgets.javascriptGzip) failures.push("JavaScript gzip budget exceeded");
if (cssGzip > budgets.cssGzip) failures.push("CSS gzip budget exceeded");
if (fontsRaw > budgets.fontsRaw) failures.push("Font asset budget exceeded");

if (failures.length > 0) {
  for (const failure of failures) console.error(`[FAIL] ${failure}`);
  process.exitCode = 1;
} else {
  console.log("[PASS] Production asset budgets");
}

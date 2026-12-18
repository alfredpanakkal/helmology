import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outputRoot = process.env.OUTPUT_DIR || "/tmp/helmology-app-captures";
const desktopDir = path.join(outputRoot, "desktop");
const mobileDir = path.join(outputRoot, "mobile");

const apps = [
  { id: "warning", name: "HELM.Warning", url: "https://navarea.helmology.com/" },
  { id: "ports", name: "HELM.Ports", url: "https://ports.helmology.com/" },
  { id: "almanac", name: "HELM.Almanac", url: "https://almanac.helmology.com/" },
  { id: "seatime", name: "HELM.Seatime", url: "https://seatime.helmology.com/" },
  { id: "pomodoro", name: "HELM.Pomodoro", url: "https://pomodoro.helmology.com/" },
  { id: "tools", name: "HELM.Tools", url: "https://tools.helmology.com/" },
];

const tabletDir = path.join(outputRoot, "tablet");
const narrowMobileDir = path.join(outputRoot, "mobile-narrow");

const viewports = [
  { id: "desktop", width: 1440, height: 810, isMobile: false, directory: desktopDir },
  { id: "tablet", width: 768, height: 1024, isMobile: true, directory: tabletDir },
  { id: "mobile", width: 390, height: 844, isMobile: true, directory: mobileDir },
  { id: "mobile-narrow", width: 360, height: 800, isMobile: true, directory: narrowMobileDir },
];

await mkdir(desktopDir, { recursive: true });
await mkdir(mobileDir, { recursive: true });
await mkdir(tabletDir, { recursive: true });
await mkdir(narrowMobileDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const results = [];
const failures = [];

try {
  for (const app of apps) {
    for (const viewport of viewports) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
        isMobile: viewport.isMobile,
        hasTouch: viewport.isMobile,
        colorScheme: "light",
        reducedMotion: "reduce",
        locale: "en-US",
        timezoneId: "UTC",
      });

      const page = await context.newPage();
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];

      page.on("console", (message) => {
        if (message.type() === "error") consoleErrors.push(message.text().slice(0, 300));
      });
      page.on("pageerror", (error) => pageErrors.push(error.message.slice(0, 300)));
      page.on("requestfailed", (request) => {
        failedRequests.push({
          url: request.url().slice(0, 300),
          error: request.failure()?.errorText || "request failed",
        });
      });

      const filename = `${app.id}-${viewport.id}.png`;
      const screenshotPath = path.join(viewport.directory, filename);
      let status = null;
      let title = "";
      let finalUrl = app.url;
      let bodyPreview = "";
      let error = null;

      try {
        const response = await page.goto(app.url, {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });
        status = response?.status() ?? null;
        finalUrl = page.url();

        await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
        await page.locator("body").waitFor({ state: "visible", timeout: 10000 });
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            Array.from(document.images).map((image) =>
              image.decode().catch(() => undefined),
            ),
          );
        });
        await page.waitForTimeout(2500);

        title = await page.title();
        bodyPreview = (await page.locator("body").innerText().catch(() => ""))
          .replace(/\s+/g, " ")
          .slice(0, 500);

        await page.screenshot({
          path: screenshotPath,
          fullPage: false,
          animations: "disabled",
          caret: "hide",
        });

        if (!response || status >= 400) {
          error = `Main document returned HTTP ${status ?? "no response"}`;
        } else if (!title.trim() || bodyPreview.length < 30) {
          error = "Page title or visible content is unexpectedly empty";
        }
      } catch (captureError) {
        error = captureError instanceof Error ? captureError.message : String(captureError);
        if (page.url() !== "about:blank") {
          await page.screenshot({ path: screenshotPath, fullPage: false }).catch(() => {});
        }
      }

      const result = {
        app: app.name,
        id: app.id,
        requestedUrl: app.url,
        finalUrl,
        viewport: viewport.id,
        width: viewport.width,
        height: viewport.height,
        httpStatus: status,
        title,
        bodyPreview,
        screenshot: screenshotPath,
        consoleErrors,
        pageErrors,
        failedRequests: failedRequests.slice(0, 20),
        error,
      };
      results.push(result);
      if (error) failures.push(result);

      await context.close();
      console.log(
        `[${app.id}/${viewport.id}] HTTP ${status ?? "?"} — ${title || "untitled"}${error ? ` — ERROR: ${error}` : ""}`,
      );
    }
  }
} finally {
  await browser.close();
}

await writeFile(
  path.join(outputRoot, "capture-manifest.json"),
  JSON.stringify({ generatedAt: new Date().toISOString(), results, failures }, null, 2),
);

console.log(`Captured ${results.length} screenshots; ${failures.length} capture failures.`);
if (failures.length) process.exitCode = 1;

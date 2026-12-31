import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import puppeteer from "puppeteer";

const DEFAULT_IMAGE_PATH = resolve(
  "data-sample",
  "results",
  "week-read.png",
);

export async function createWeekImage(html, imagePath = DEFAULT_IMAGE_PATH) {
  await mkdir(dirname(imagePath), { recursive: true });

  const browser = await puppeteer.launch({ headless: true });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1080, height: 1080, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: "load" });
    await page.screenshot({ path: imagePath, type: "png" });
  } finally {
    await browser.close();
  }

  return imagePath;
}

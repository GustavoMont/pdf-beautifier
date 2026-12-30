import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import puppeteer from "puppeteer";

const DEFAULT_OUTPUT_PATH = resolve("data-sample", "results", "output.pdf");

export async function createPdf(htmlContent, outputPath = DEFAULT_OUTPUT_PATH) {
  const pdfPath = resolve(outputPath);
  await mkdir(dirname(pdfPath), { recursive: true });

  const browser = await puppeteer.launch();

  try {
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "load" });
    await page.pdf({
      path: pdfPath,
      format: "A4",
      landscape: false,
      printBackground: true,
    });
  } finally {
    await browser.close();
  }

  return pdfPath;
}

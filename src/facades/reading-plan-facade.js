import { resolve } from "node:path";
import { createPdf } from "../utils/create-pdf.js";
import { createHtml } from "../utils/create-html.js";
import { editTextManually } from "../utils/edit-text-manually.js";
import { embedStyles } from "../utils/embed-styles.js";
import { readPdf } from "../utils/read-pdf.js";

const DEFAULT_SOURCE_PATH = resolve(
  "data-sample",
  "sample",
  "plano_leitura_rmm.pdf",
);

async function extractTexts(sourcePath) {
  console.log("Lendo PDF...");
  const texts = await readPdf(sourcePath);
  return editTextManually(texts);
}

async function createStyledHtml(editedLines) {
  console.log("Transformando em HTML...");
  const htmlContent = createHtml(editedLines);
  return embedStyles(htmlContent);
}

async function exportPdf(htmlContent, outputPath) {
  const pdfPath = await createPdf(htmlContent, outputPath);
  console.log(`PDF CRIADO: ${pdfPath}`);
  return pdfPath;
}

export async function createReadingPlanPdf({
  sourcePath = DEFAULT_SOURCE_PATH,
  outputPath,
} = {}) {
  const editedLines = await extractTexts(sourcePath);
  const htmlContent = await createStyledHtml(editedLines);
  return exportPdf(htmlContent, outputPath);
}

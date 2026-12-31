import { createPdf } from "#/utils/documents/create-pdf.js";
import { createHtml } from "#/utils/rendering/create-html.js";
import { editTextManually } from "#/utils/input/edit-text-manually.js";
import { embedStyles } from "#/utils/rendering/embed-styles.js";
import { readPdf } from "#/utils/documents/read-pdf.js";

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
  sourcePath,
  outputPath,
} = {}) {
  const editedLines = await extractTexts(sourcePath);
  const htmlContent = await createStyledHtml(editedLines);
  return exportPdf(htmlContent, outputPath);
}

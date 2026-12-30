"use strict";

import { resolve } from "node:path";
import { readFile, writeFile, unlink } from "node:fs/promises";
import { createPdf } from "./utils/create-pdf.js";
import { createHtml } from "./utils/create-html.js";
import { embedStyles } from "./utils/embed-styles.js";
import { readPdf } from "./utils/read-pdf.js";
import { waitForManualEdit } from "./utils/wait-for-manual-edit.js";

const filePath = resolve("data-sample", "sample", "plano_leitura_rmm.pdf");

console.log("Lendo PDF...");
const texts = await readPdf(filePath);

const textsPath = resolve("texts.txt");
const extractedLines = texts.flatMap((pageText) => pageText.split(/\r?\n/));
await writeFile(textsPath, extractedLines.join("\n"), "utf8");

console.log(
  `Textos extraídos em ${textsPath}. Edite uma linha por item do array.`,
);
await waitForManualEdit(
  "Edição manual do TXT: pressione Enter para gerar o PDF...",
);

const editedLines = (await readFile(textsPath, "utf8")).split(/\r?\n/);
await unlink(textsPath);

console.log("Transformando em HTML...");
let htmlContent = createHtml(editedLines);
htmlContent = await embedStyles(htmlContent);

const pdfPath = await createPdf(htmlContent);
console.log(`PDF CRIADO: ${pdfPath}`);

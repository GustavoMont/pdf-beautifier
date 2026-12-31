"use strict";

import { resolve } from "node:path";
import { createPdf } from "./utils/create-pdf.js";
import { createHtml } from "./utils/create-html.js";
import { editTextManually } from "./utils/edit-text-manually.js";
import { embedStyles } from "./utils/embed-styles.js";
import { readPdf } from "./utils/read-pdf.js";

const filePath = resolve("data-sample", "sample", "plano_leitura_rmm.pdf");

console.log("Lendo PDF...");
const texts = await readPdf(filePath);
const editedLines = await editTextManually(texts);

console.log("Transformando em HTML...");
let htmlContent = createHtml(editedLines);
htmlContent = await embedStyles(htmlContent);

const pdfPath = await createPdf(htmlContent);
console.log(`PDF CRIADO: ${pdfPath}`);

"use strict";

import { resolve } from "node:path";
import { readFile, writeFile } from "node:fs/promises";
import { createPdf } from "./utils/create-pdf.js";
import { createHtml } from "./utils/create-html.js";
import { embedStyles } from "./utils/embed-styles.js";
import { readPdf } from "./utils/read-pdf.js";
import { waitForManualEdit } from "./utils/wait-for-manual-edit.js";

const filePath = resolve("data-sample", "sample", "plano_leitura_rmm.pdf");

console.log("Lendo PDF...");
const texts = await readPdf(filePath);

console.log("Transformando em HTML...");
let htmlContent = createHtml(texts);

htmlContent = await embedStyles(htmlContent);

await writeFile(resolve("data-sample", "results", "html.html"), htmlContent);

console.log("HTML CRIADO!!!!");
console.log("Edite data-sample/results/html.html agora, se quiser.");
await waitForManualEdit("Edição manual: pressione Enter para gerar o PDF...");

htmlContent = await readFile(resolve("data-sample", "results", "html.html"), "utf8");

const pdfPath = await createPdf(htmlContent);
console.log(`PDF CRIADO: ${pdfPath}`);

"use strict";

import { PDFParse } from "pdf-parse";
import { resolve } from "node:path";
import { readFile, writeFile } from "node:fs/promises";
import { createPdf } from "./utils/create-pdf.js";
import { embedStyles } from "./utils/embed-styles.js";

const filePath = resolve("data-sample", "sample", "plano_leitura_rmm.pdf");

const fileBuffer = await readFile(filePath);

console.log("Lendo PDF...");
const parser = new PDFParse({ data: fileBuffer });

const { pages } = await parser.getText();

let htmlContent = `
<html>
<head>
</head>

<body>


`;

console.log("Transformando em HTML...");
for await (const { text: pageText } of pages) {
  const pageLines = pageText.split("\n");

  for (const line of pageLines) {
    if (!line) continue;
    const tag = line[0]?.match(/\d/) ? "p" : "h3";
    htmlContent += `<${tag}>${line.replace("\n", "")}</${tag}>\n`;
  }
}

htmlContent += `
</body>
</html>
`;

htmlContent = await embedStyles(htmlContent);

await writeFile(resolve("data-sample", "results", "html.html"), htmlContent);

console.log("HTML CRIADO!!!!");

const pdfPath = await createPdf(htmlContent);
console.log(`PDF CRIADO: ${pdfPath}`);

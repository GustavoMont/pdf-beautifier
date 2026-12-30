"use strict";

import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";

export async function readPdf(filePath) {
  const fileBuffer = await readFile(filePath);
  const parser = new PDFParse({ data: fileBuffer });
  const { pages } = await parser.getText();

  return pages.map(({ text }) => text);
}

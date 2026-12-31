"use strict";

import { readFile, unlink, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { waitForManualEdit } from "#/utils/input/wait-for-manual-edit.js";

const DEFAULT_TEXT_PATH = resolve("texts.txt");

function createEditableText(pageTexts) {
  return pageTexts
    .flatMap((pageText) => pageText.split(/\r?\n/))
    .join("\n");
}

export async function editTextManually(texts) {
  const editableText = createEditableText(texts);
  await writeFile(DEFAULT_TEXT_PATH, editableText, "utf8");

  console.log(
    `Textos extraídos em ${DEFAULT_TEXT_PATH}. Edite uma linha por item do array.`,
  );
  await waitForManualEdit(
    "Edição manual do TXT: pressione Enter para gerar o PDF...",
  );

  const editedLines = (await readFile(DEFAULT_TEXT_PATH, "utf8")).split(
    /\r?\n/,
  );
  await unlink(DEFAULT_TEXT_PATH);

  return editedLines;
}

import { resolve } from "node:path";
import { askWeekNumber } from "../utils/ask-week-number.js";
import { editTextManually } from "../utils/edit-text-manually.js";
import { getWeekTexts } from "../utils/get-week-texts.js";
import { readPdf } from "../utils/read-pdf.js";

const DEFAULT_SOURCE_PATH = resolve(
  "data-sample",
  "sample",
  "plano_leitura_rmm.pdf",
);

export async function executeWeekReadTask({
  sourcePath = DEFAULT_SOURCE_PATH,
} = {}) {
  console.log("Lendo PDF...");
  const texts = await readPdf(sourcePath);
  const weekNumber = await askWeekNumber();
  const editedTexts = await editTextManually(texts);
  const weekTexts = getWeekTexts(editedTexts, weekNumber);

  console.log({ weekTexts, weekNumber });
}

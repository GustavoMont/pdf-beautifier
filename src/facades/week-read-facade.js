import { resolve } from "node:path";
import { askWeekNumber } from "#/utils/input/ask-week-number.js";
import { editTextManually } from "#/utils/input/edit-text-manually.js";
import { getWeekTexts } from "#/utils/data/get-week-texts.js";
import { getWeekDates } from "#/utils/data/get-week-dates.js";
import { createWeekHtml } from "#/utils/rendering/create-week-html.js";
import { createWeekImage } from "#/utils/rendering/create-week-image.js";
import { embedStyles } from "#/utils/rendering/embed-styles.js";
import { readPdf } from "#/utils/documents/read-pdf.js";

export async function executeWeekReadTask({ sourcePath } = {}) {
  console.log("Lendo PDF...");
  const texts = await readPdf(sourcePath);
  const weekNumber = await askWeekNumber();
  const editedTexts = await editTextManually(texts);
  const weekTexts = getWeekTexts(editedTexts, weekNumber);
  const weekDates = getWeekDates(editedTexts, weekNumber);

  const weekHtml = await embedStyles(
    createWeekHtml(weekTexts, weekDates),
    resolve("src", "styles", "week-read.css"),
  );
  const imagePath = await createWeekImage(
    weekHtml,
    resolve("data-sample", "results", `week-read.png`),
  );
  console.log(`Imagem da semana criada em ${imagePath}.`);
}

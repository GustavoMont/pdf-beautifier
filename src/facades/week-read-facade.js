import { resolve } from "node:path";
import { askWeekNumber } from "../utils/ask-week-number.js";
import { editTextManually } from "../utils/edit-text-manually.js";
import { getWeekTexts } from "../utils/get-week-texts.js";
import { getWeekDates } from "../utils/get-week-dates.js";
import { createWeekHtml } from "../utils/create-week-html.js";
import { createWeekImage } from "../utils/create-week-image.js";
import { embedStyles } from "../utils/embed-styles.js";
import { readPdf } from "../utils/read-pdf.js";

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

export function getWeekTexts(editedTexts, weekNumber) {
  const dayTexts = editedTexts
    .filter(Boolean)
    .filter((text) => /^\d/.test(text.trim()));
  const weekStart = (weekNumber - 1) * 7;
  const weekEnd = weekNumber === 52 ? dayTexts.length : weekStart + 7;

  return dayTexts.slice(weekStart, weekEnd);
}

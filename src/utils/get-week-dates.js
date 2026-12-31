const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];
const MONTH_LENGTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function normalizeMonth(text) {
  return text
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

function getDateFromDayIndex(dayIndex) {
  let remainingDays = dayIndex;

  for (let monthIndex = 0; monthIndex < MONTH_LENGTHS.length; monthIndex += 1) {
    const monthLength = MONTH_LENGTHS[monthIndex];
    if (remainingDays < monthLength) {
      return { month: MONTHS[monthIndex], day: String(remainingDays + 1) };
    }
    remainingDays -= monthLength;
  }

  return null;
}

export function getWeekDates(editedTexts, weekNumber) {
  const dates = [];
  let currentMonth;

  for (const text of editedTexts) {
    const monthIndex = MONTHS.findIndex(
      (month) => normalizeMonth(month) === normalizeMonth(text),
    );
    if (monthIndex !== -1) {
      currentMonth = MONTHS[monthIndex];
      continue;
    }

    const dayMatch = text.trim().match(/^(\d+)\s*\.?\s*/);
    if (dayMatch && currentMonth) {
      dates.push({ month: currentMonth, day: dayMatch[1] });
    }
  }

  const weekStart = (weekNumber - 1) * 7;
  const weekEnd = weekNumber === 52 ? dates.length : weekStart + 7;
  const selectedDates = dates.slice(weekStart, weekEnd);
  if (selectedDates.length === weekEnd - weekStart) return selectedDates;

  const fallbackLength = weekNumber === 52 ? 365 - weekStart : 7;

  return Array.from({ length: fallbackLength }, (_, index) =>
    getDateFromDayIndex(weekStart + index),
  ).filter(Boolean);
}

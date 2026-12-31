function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getDayEntry(text, index) {
  const match = text.trim().match(/^(\d+)\s*\.?\s*(.*)$/);
  return {
    day: match?.[1] ?? String(index + 1),
    readings: match?.[2] ?? text.trim(),
  };
}

function createDateRange(weekDates) {
  if (!weekDates?.length) return "Leituras";
  const firstDate = weekDates[0];
  const lastDate = weekDates.at(-1);
  if (firstDate.month === lastDate.month) {
    return `${firstDate.month} · dias ${firstDate.day}–${lastDate.day}`;
  }
  return `${firstDate.month} ${firstDate.day} – ${lastDate.month} ${lastDate.day}`;
}

export function createWeekHtml(weekTexts, weekDates = []) {
  const days = weekTexts
    .map((text, index) => {
      const entry = getDayEntry(text, index);
      const date = weekDates[index];
      const heading = `Dia ${date?.day ?? entry.day}`;
      const readings = entry.readings
        .split(";")
        .map((reading) => reading.trim())
        .filter(Boolean)
        .map((reading) => `<span class="reading">${escapeHtml(reading)}</span>`)
        .join("");

      return `      <section class="day-card">
        <h2>${escapeHtml(heading)}</h2>
        <div class="readings">${readings}</div>
    </section>`;
    })
    .join("\n");
  const title = createDateRange(weekDates);

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
</head>
<body>
  <main>
    <header>
      <p class="eyebrow">Plano de leitura</p>
      <h1>${escapeHtml(title)}</h1>
      <div class="rule" aria-hidden="true"></div>
    </header>
    <div class="days">
${days}
    </div>
  </main>
</body>
</html>
`;
}

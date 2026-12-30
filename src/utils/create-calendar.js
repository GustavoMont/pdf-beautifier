"use strict";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function createMonth({ title, entries }, sectionIndex) {
  const days = entries.map(({ number }) => {
    const safeNumber = escapeHtml(number);
    return `<a class="calendar-day" href="#reading-${sectionIndex}-${safeNumber}">${safeNumber}</a>`;
  }).join("\n");

  return `<section class="calendar-month" aria-label="${escapeHtml(title)}">
  <h2>${escapeHtml(title)}</h2>
  <div class="calendar-days">${days}</div>
</section>`;
}

export function createCalendar(sections) {
  const months = sections
    .map((section, index) => createMonth(section, index + 1))
    .join("\n");

  return `<section class="calendar-page" aria-labelledby="calendar-title">
  <h1 id="calendar-title" class="calendar-title">Calendário de leitura</h1>
  <nav class="calendar-grid" aria-label="Dias de leitura por mês">
${months}
  </nav>
</section>`;
}

"use strict";

import { createCalendar } from "#/utils/rendering/create-calendar.js";

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeLines(texts) {
  return texts
    .flatMap((text) => text.split(/\r?\n/))
    .map((line) => line.trim())
    .filter(Boolean);
}

function getItemNumber(line) {
  const match = line.match(/^(\d+)\s*\.?\s*(.*)$/);
  if (!match) return null;

  return { number: match[1], content: match[2].trim() };
}

function getListItems(content) {
  if (!content) return [];

  const items = [];
  const pattern = /(?:^|[\s.])((?:\d+\s*)?[\p{L}]+)\s+(\d+(?:[:.-]\d+)*)/gu;

  for (const match of content.matchAll(pattern)) {
    const label = match[1].replace(/\s+/g, " ").trim();
    const number = match[2];

    if (label.toLocaleLowerCase() === "e" && items.length > 0) {
      items[items.length - 1] += ` e ${number}`;
      continue;
    }

    items.push(`${label} ${number}`);
  }

  return items.length > 0 ? items : [content];
}

function createSection(title, entries, sectionIndex) {
  const itemCount = Math.max(1, ...entries.map(({ items }) => items.length));
  const rows = entries.map(({ number, items }) => {
    const listItems = items
      .map((item) => `<li class="reading-item">${escapeHtml(item)}</li>`)
      .join("");

    return `<li class="entry-item" id="reading-${sectionIndex}-${number}">
  <span class="entry-number">${escapeHtml(number)}</span>
  <ul class="reading-list" style="--item-count: ${itemCount}">${listItems}</ul>
</li>`;
  }).join("\n");

  return `<section class="list-section" aria-labelledby="section-${sectionIndex}">
  <h2 class="list-title" id="section-${sectionIndex}">${escapeHtml(title)}</h2>
  <ol class="entry-list">
${rows}
  </ol>
</section>`;
}

function addSection(sections, title, entries) {
  if (!title) return;
  sections.push({ title, entries });
}

export function createHtml(texts) {
  const sections = [];
  let currentTitle = "";
  let currentEntries = [];

  for (const line of normalizeLines(texts)) {
    const item = getItemNumber(line);

    if (item) {
      currentTitle ||= "Lista";
      currentEntries.push({ number: item.number, items: getListItems(item.content) });
      continue;
    }

    if (!currentTitle) {
      currentTitle = line;
      continue;
    }

    addSection(sections, currentTitle, currentEntries);
    currentTitle = line;
    currentEntries = [];
  }

  addSection(sections, currentTitle, currentEntries);

  const sectionHtml = sections
    .map(({ title, entries }, index) => createSection(title, entries, index + 1))
    .join("\n");
  const calendarHtml = createCalendar(sections);

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
</head>
<body>
<main class="document">
${calendarHtml}
${sectionHtml}
</main>
</body>
</html>
`;
}

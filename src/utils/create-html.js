"use strict";

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function createHtml(texts) {
  const content = texts
    .flatMap((text) => text.split("\n"))
    .filter((line) => line.trim())
    .map((line) => {
      const tag = /^\d/.test(line) ? "p" : "h3";
      return `<${tag}>${escapeHtml(line.trim())}</${tag}>`;
    })
    .join("\n");

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
</head>
<body>
${content}
</body>
</html>
`;
}

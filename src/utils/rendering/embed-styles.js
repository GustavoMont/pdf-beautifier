"use strict";

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const DEFAULT_STYLES_PATH = resolve("src", "styles", "default.css");

export async function embedStyles(
  htmlContent,
  stylesPath = DEFAULT_STYLES_PATH,
) {
  const styles = await readFile(stylesPath, "utf8");
  const styleTag = `<style>\n${styles}\n</style>`;

  if (htmlContent.includes("</head>")) {
    return htmlContent.replace("</head>", `${styleTag}\n</head>`);
  }

  return htmlContent.replace(/<html(?:\s[^>]*)?>/i, (htmlTag) => {
    return `${htmlTag}\n<head>\n${styleTag}\n</head>`;
  });
}

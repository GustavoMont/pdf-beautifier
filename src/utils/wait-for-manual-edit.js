"use strict";

import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

export async function waitForManualEdit(
  message = "Edite o HTML manualmente e pressione Enter para continuar...",
) {
  const terminal = createInterface({ input: stdin, output: stdout });
  await terminal.question(`${message}\n`);
  terminal.close();
}

import { readTerminalInput } from "#/utils/read-terminal-input.js";

export async function waitForManualEdit(
  message = "Edite o HTML manualmente e pressione Enter para continuar...",
) {
  await readTerminalInput(`${message}\n`);
}

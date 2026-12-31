import { readTerminalInput } from "#/utils/input/read-terminal-input.js";

export async function waitForManualEdit(
  message = "Edite o HTML manualmente e pressione Enter para continuar...",
) {
  await readTerminalInput(`${message}\n`);
}

import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const terminal = createInterface({ input: stdin, output: stdout, terminal: false });

export function readTerminalInput(message) {
  return terminal.question(message);
}

export function closeTerminalInput() {
  terminal.close();
}

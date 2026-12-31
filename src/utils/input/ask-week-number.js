import { readTerminalInput } from "#/utils/input/read-terminal-input.js";

export async function askWeekNumber() {
  while (true) {
    const answer = await readTerminalInput("Qual semana estamos (1-52)? ");
    const weekNumber = Number(answer.trim());

    if (Number.isInteger(weekNumber) && weekNumber >= 1 && weekNumber <= 52) {
      return weekNumber;
    }

    console.log("Digite um número inteiro entre 1 e 52.");
  }
}

import { resolve } from "node:path";
import { createReadingPlanPdf } from "./facades/reading-plan-facade.js";
import { executeWeekReadTask } from "./facades/week-read-facade.js";
import {
  closeTerminalInput,
  readTerminalInput,
} from "./utils/read-terminal-input.js";

const sourcePath = resolve(
  "data-sample",
  "sample",
  "Leitura-Anual-da-Biblia-Cronologica_compressed.pdf",
);

const tasks = [
  {
    id: "1",
    label: "Gerar PDF do plano de leitura",
    run: createReadingPlanPdf,
  },
  {
    id: "2",
    label: "Leitura da semana",
    run: executeWeekReadTask,
  },
  {
    id: "0",
    label: "Encerrar programa",
    run: null,
  },
];

try {
  let shouldExit = false;

  while (!shouldExit) {
    console.log("\nTasks disponíveis:");
    for (const task of tasks) {
      console.log(`${task.id}. ${task.label}`);
    }

    const answer = await readTerminalInput("Escolha uma task: ");
    const choice = answer.trim();
    const selectedTask = tasks.find((task) => task.id === choice);

    if (!selectedTask) {
      console.log("Opção inválida. Tente novamente.");
      continue;
    }

    if (selectedTask.run === null) {
      shouldExit = true;
      continue;
    }

    await selectedTask.run({ sourcePath });
  }
} finally {
  closeTerminalInput();
}

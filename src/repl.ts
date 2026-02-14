
import {State,initializeState} from "./state.js"

export function cleanInput(input: string): string[] {
 return input.trim().split(/\s+/);
}

export async function startREPL(state:State) {
     
     const commands = state.commands;

     state.rl.prompt();

     state.rl.on("line", async(line) => {
     const words = cleanInput(line);

     if (words.length === 0) {
       state.rl.prompt();
        return;
     }
    const commandName = words[0];
    const command = commands[commandName];

    if (!command) {
      console.log("Unknown command");
      state.rl.prompt();
      return;
    }

    try {
      await command.callback(state,...words.slice(1));
    } catch (err) {
      console.error("Error running command:", err);
    }
    state.rl.prompt();
  });
}

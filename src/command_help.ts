import type { CLICommand } from "./command.js";
import {State}from "./state.js"

export async function commandHelp(state:State):Promise<void> {
    const commands =state.commands;
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n");

  for (const key in commands) {
    const command = commands[key];
    console.log(`${command.name}: ${command.description}`);
  }
}

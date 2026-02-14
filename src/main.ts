// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import {type State, initializeState } from "./state.js";
function main() {
  const state:State = initializeState();
  startREPL(state);
  }

main();
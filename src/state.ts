import { createInterface,type Interface }  from "readline"
import { CLICommand } from "./command.js";
import { getCommands } from "./commands.js";
import { pokeApi } from "./pokeapi.js";
import { Pokemon } from "./pokemon.js";

export type State ={
 rl:Interface;
 commands:Record<string,CLICommand>;
 pokeapi:pokeApi;
 prevUrl?:string;
 nextUrl?:string;
 pokedex:Record<string,Pokemon>;
}

export function initializeState():State{
 const rl=createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "Pokedex > ",
  });
 const commands=getCommands();
 const pokedex: Record<string, Pokemon> = {}; 
 return {rl,commands ,pokeapi:new pokeApi,pokedex};
}
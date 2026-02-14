import type { CLICommand } from "./command.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { mapCommand } from "./map.js";
import { mapbCommand } from "./mapb.js";
import {exploreCommand} from "./explore.js"
import {catchCommand} from "./catch.js"
import { inspectCommand } from "./inspect.js";
import { pokedex } from "./pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map:{
        name:"map",
        description:"locations",
        callback:mapCommand,
    },
    mapb:{
     name:"mapb",
     description:"prevlocations",
     callback:mapbCommand,
    },
    explore:{
      name:"explore",
      description:"explore loc",
      callback:exploreCommand,
    },
    catch:{
      name:"catch",
      description:"catch pokemon",
      callback:catchCommand,
    },
    inspect:{
      name:"inspect",
      description:"if pokemon caughted",
      callback:inspectCommand,
    },
    pokedex:{
      name:"pokedex",
      description:"prints a list of all the Pokemon ",
      callback:pokedex,
    },
  };
}

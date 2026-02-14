import {State} from "./state.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state:State,...arg:string[]) => Promise<void>;
};

import { State } from "./state";

export async function pokedex(state: State): Promise<void> {
  const pokemon = state.pokedex;

  if (Object.keys(pokemon).length === 0) {
    console.log("You have not caught any Pokemon");
    return;
  }

  console.log("Your Pokedex:");

  for (const name in pokemon) {
    console.log(`- ${name}`);
  }
}

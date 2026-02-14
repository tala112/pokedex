import { State } from "./state";

export async function catchCommand(state:State,pokemon?:string):Promise<void> {
    if(!pokemon){
    console.log("Please provide a Pokemon name.");
    return;
  }

    console.log(`Throwing a Pokeball at ${pokemon}...`);

    try {
        const data = await state.pokeapi.fetchPokemon(pokemon);
        const baseExp = data.base_experience;

        const catchChance = Math.max(0.1, 50 / (baseExp + 1));
        const roll = Math.random();

        if (roll < catchChance) {
            state.pokedex[pokemon] = data; 
            console.log(`${pokemon} was caught!`);
        } else {
            console.log(`${pokemon} escaped!`);
        }
    } catch (err) {
        if(err instanceof Error)console.log(`Failed to catch ${pokemon}:`, err.message);
    }


}
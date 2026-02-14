import {State} from "./state.js"
export async function  exploreCommand(state:State,location?:string):Promise<void> {
   if(!location){
    console.log("Please provide a location area name.");
    return;
  }
   console.log(`Exploring ${location}...`);
   const data = await state.pokeapi.fetchLocation(location);

     console.log("Found Pokemon:");
   for (const encounter of data.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);

 //  console.log(data.name +" "+ data.id);}

}

  

 
}




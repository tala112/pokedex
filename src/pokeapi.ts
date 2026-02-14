import { Cache } from "./pokecache.js";
import { Pokemon } from "./pokemon.js";

  export type locations={
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
  };


 export type location={
  id: number;
  name: string;
  pokemon_encounters:{
    pokemon: {
      name: string;
      url: string;
    };
  }[];
 }

export class pokeApi{
    
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache: Cache;

      constructor(cacheInterval: number = 1000 * 60 * 5) { 
      this.cache = new Cache(cacheInterval);
      }

    async fetchLocations(pageURL?:string):Promise<locations>{
    const url =
      pageURL ?? `${pokeApi.baseURL}/location-area`;

    const cached = this.cache.get<locations>(url);
    if (cached) {
      console.log("[Cache] Using cached locations for", url);
      return cached;
    }
    else{
     const res = await fetch(url);
     if (!res.ok) {
      throw new Error("Failed to fetch locations");
     }
    const data: locations = await res.json();
    this.cache.add(url, data);
    return data;
    }
  }

    async fetchLocation(loc:string):Promise<location>{
        const url = `${pokeApi.baseURL}/location-area/${loc}`;

        const cached=this.cache.get<location>(url);
        if(cached){
         console.log("[Cache] Using cached location for", url);
         return cached;
        }
        else{
          const res = await fetch(url);
        if (!res.ok) {
        throw new Error("Failed to fetch location");
        }
        const data=res.json();
        this.cache.add(url,data);
        return data;
    }
    }

    async fetchPokemon(name: string): Promise<Pokemon> {
    const url = `${pokeApi.baseURL}/pokemon/${name}`;

    const cached = this.cache.get<Pokemon>(url);
    if (cached) {
        console.log("[Cache] Using cached Pokemon for", name);
        return cached;
    }

    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Pokemon "${name}" not found`);
    }

    const data = await res.json() as Pokemon;
    this.cache.add(url, data);

    return data;
}

}



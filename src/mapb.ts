import { State } from "./state";

export async function mapbCommand(state: State): Promise<void> {

     if (!state.prevUrl) {
    console.log("you're on the first page");
    return;
  }
  const data = await state.pokeapi.fetchLocations(
    state.prevUrl
  );

  data.results.forEach(loc => {
    console.log(loc.name);
  });

  state.nextUrl = data.next ?? undefined;
  state.prevUrl = data.previous ?? undefined;
}

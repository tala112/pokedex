import { State } from "./state";

export async function mapCommand(state: State): Promise<void> {
  const data = await state.pokeapi.fetchLocations(
    state.nextUrl
  );

  data.results.forEach(loc => {
    console.log(loc.name);
  });

  state.nextUrl = data.next ?? undefined;
  state.prevUrl = data.previous ?? undefined;
}

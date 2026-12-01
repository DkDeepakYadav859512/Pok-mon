import pokemonApi from "../api/pokemonApi";


export const getPokemon = async () =>{
    const response = await pokemonApi.get("/pokemon?limit=20") 
    return response.data.results;
};
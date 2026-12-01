
import { createContext, useEffect, useState } from "react";
import { getPokemon } from "../Sevices/pokemonService";


export const PokemonContext = createContext();


function PokemonProvider({ children }) {

    
    const [pokemon, setPokemon] = useState([]);

    
    const [myTeam, setMyTeam] = useState([]);

    
    const [loading, setLoading] = useState(true);

    
    const [search, setSearch] = useState("");

    
    const filteredPokemon = pokemon.filter((item) =>
        item.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    
    useEffect(() => {

        const fetchPokemon = async () => {

            try {
                const data = await getPokemon();
                setPokemon(data);

            } catch (error) {
                console.log("Pokemon API Error:", error);

            } finally {
                setLoading(false);
            }
        };

        fetchPokemon();

    }, []);

    // Add Pokemon (duplicate add nahi hoga)
    const handleAdd = (item) => {

        setMyTeam((prev) => {

            const alreadyAdded = prev.some(
                (pokemon) => pokemon.name === item.name
            );

            if (alreadyAdded) {
                return prev;
            }

            return [...prev, item];
        });
    };

    // Remove Pokemon
    const handleRemove = (item) => {

        setMyTeam((prev) => {
            return prev.filter(
                (pokemon) => pokemon.name !== item.name
            );
        });
    };

    return (
        <PokemonContext.Provider
            value={{
                pokemon,
                myTeam,
                loading,
                search,
                setSearch,
                filteredPokemon,
                handleAdd,
                handleRemove
            }}
        >
            {children}
        </PokemonContext.Provider>
    );
}

export default PokemonProvider;

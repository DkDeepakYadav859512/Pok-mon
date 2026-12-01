
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import "./Detail.css";

function Detail() {

    
    const { id } = useParams();

    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);

    
    useEffect(() => {

        const fetchPokemon = async () => {

            try {

                const response = await axios.get(
                    `https://pokeapi.co/api/v2/pokemon/${id}`
                );

                setPokemon(response.data);

            } catch (error) {

                console.log("Pokemon Detail Error:", error);

            } finally {

                setLoading(false);

            }
        };

        fetchPokemon();

    }, [id]);

    if (loading) {
        return <h2>Loading Pokemon...</h2>;
    }

    if (!pokemon) {
        return <h2>Pokemon not found!</h2>;
    }

    return (

        <div id="mainDetail">

            <h1>{pokemon.name}</h1>

            <h2>#{pokemon.id}</h2>

            <img
                src={pokemon.sprites.other["official-artwork"].front_default}
                alt={pokemon.name}
            />

            <h3>Height: {pokemon.height / 10} m</h3>

            <h3>Weight: {pokemon.weight / 10} kg</h3>

            <h3>Types</h3>

            {pokemon.types.map((item) => (
                <p key={item.type.name}>
                    {item.type.name}
                </p>
            ))}

        </div>
    )
}

export default Detail;

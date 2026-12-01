
import React, { useContext } from 'react'
import Card from '../../Component/Card/Card'
import "./Pokemon.css"
import { PokemonContext } from '../../Context/PokemonContext';

function Pokemon() {
    const { search, setSearch } = useContext(PokemonContext);

    const typeOfPokemon = [
        "Normal",
        "Fire",
        "Water",
        "Electric",
        "Grass",
        "Ice",
        "Fighting",
        "Posion",
        "Ground",
        "Flying"
    ]

    return (
        <div id="mainPokemanPage">
            <div id="pokemonHeader">
                <h1>Pokemon</h1>
                {typeOfPokemon.map((item, index) => {
                    return (
                        <div id="allPokemontype" key={index}>
                            <p>{item}</p>
                        </div>
                    )
                })}
                <input
                    type="text"
                    placeholder='Enter your Pokemon'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <Card showButton={true} />

        </div>
    )
}

export default Pokemon

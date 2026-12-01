
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./Card.css";
import { PokemonContext } from "../../Context/PokemonContext";

function Card({ showButton = false, teamOnly = false }) {

    const {
        filteredPokemon,
        myTeam,
        loading,
        handleAdd,
        handleRemove
    } = useContext(PokemonContext);

    
    const cardData = teamOnly ? myTeam : filteredPokemon;

    if (loading) {
        return <p>Loading Pokemon...</p>;
    }

    
    if (teamOnly && myTeam.length === 0) {
        return <p>No Pokemon Added Yet!</p>;
    }

    
    if (cardData.length === 0) {
        return <p>No Pokemon Found!</p>;
    }

    return (
        <div id="mainCard">

            {cardData.map((item) => {

                
                const id = item.url.split("/").filter(Boolean).pop();

                
                const isAdded = myTeam.some(
                    (teamPokemon) => teamPokemon.name === item.name
                );

                return (

                    <Link
                        to={`/detail/${id}`}
                        className="cardLink"
                        key={item.name}
                    >

                        <div id="card">

                            <div id="cardImg">
                                <img
                                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}
                                    alt={item.name}
                                    loading="lazy"
                                />
                            </div>

                            <div>
                                <p>{item.name}</p>
                                <p>#{id}</p>
                            </div>

                            {showButton && (

                                <button
                                    className={isAdded ? "removeBtn" : "addBtn"}

                                    onClick={(e) => {

                                        
                                        e.preventDefault();
                                        e.stopPropagation();

                                        
                                        if (isAdded) {
                                            handleRemove(item);
                                        } else {
                                            handleAdd(item);
                                        }
                                    }}
                                >
                                    {isAdded ? "Remove Card" : "Add Card"}

                                </button>
                            )}

                        </div>

                    </Link>
                );
            })}

        </div>
    );
}

export default Card;

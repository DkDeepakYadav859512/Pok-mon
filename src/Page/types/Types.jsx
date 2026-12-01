import React from 'react'
import "./Types.css"

function Types() {
  const pokemonType = [
  "Normal",
  "Fire",
  "Water",
  "Electric",
  "Grass",
  "Ice",
  "Fighting",
  "Poison",
  "Ground",
  "Flying",
  "Psychic",
  "Bug",
  "Rock",
  "Ghost",
  "Dragon",
  "Dark",
  "Steel",
  "Fairy"
];
  return (
    <div id="mainTeam">
      <h1>Pokemon Type</h1>
      {pokemonType.map((item, index)=>{
      return(
        <div id="pokemonType" key={index}>
            <div className="pokemonType">
              <div>
                <h2>{item}</h2>
              </div>
            </div>
        </div>
        )  
      })}
    </div>
  )
}

export default Types

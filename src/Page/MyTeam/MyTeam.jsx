
import React from 'react'
import Card from '../../Component/Card/Card'
import "./MyTeam.css"


function MyTeam() {

    return (
        <div id="mainMyTeam">

            <h1>My Team</h1>

            <Card showButton={true} teamOnly={true} />

        </div>
    )
}

export default MyTeam

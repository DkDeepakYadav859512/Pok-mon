import React from 'react'
import Card from '../../Component/Card/Card'
import "./Home.css"

function Home() {
  return (
    <div id="mainHome">
        <div id="hereSection">
          <img src="https://i.pinimg.com/1200x/e4/8b/d5/e48bd581e26c652821d09d6e38468c31.jpg" alt="#" />
          
        </div>
        <div id="Featured">
          <h2>Featured Pokemon</h2>
        </div>
        <Card/>
    </div>
  )
}

export default Home

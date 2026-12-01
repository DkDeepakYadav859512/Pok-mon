import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Page/Home/Home'
import Detail from '../Page/Detail/Detail'
import MyTeam from '../Page/MyTeam/MyTeam'
import Pokemon from '../Page/Pokemon/Pokemon'
import Types from '../Page/types/Types'

function Routing() {
  return (
    <div id="mainRouting">
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/detail/:id' element={<Detail />} />
        <Route path='/myteam' element={<MyTeam />} />
        <Route path='/pokemon' element={<Pokemon />} />
        <Route path='/types' element={<Types />} />
      </Routes>
    </div>
  )
}

export default Routing

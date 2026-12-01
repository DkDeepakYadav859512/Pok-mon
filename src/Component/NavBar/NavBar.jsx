import { Route } from "react-router-dom";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import React from 'react'
import "./NavBar.css"
function NavBar() {
  return (
    <div id="mainNavBar">
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/pokemon">Pokemon</NavLink>
                <NavLink to="/detail">Details</NavLink>
                <NavLink to="/types">Types</NavLink>
                <NavLink to="/myteam">My Team</NavLink>
                

            </nav>
    </div>
  )}

export default NavBar

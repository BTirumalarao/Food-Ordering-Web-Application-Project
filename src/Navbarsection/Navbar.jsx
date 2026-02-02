import React from 'react';
import './Navbar.css';
import search from "../assets/searchicon.png";
import store from "../assets/app-store.png";
import { Link } from 'react-router-dom';



function Navbar({ count }) {
  
  return (
  <div className='navbarpage'>
        <div className="navbar">
            <Link style={{ textDecoration: "none" }} to='/'><p id='h1'>Tiru-Tomato.</p></Link>
            <ul  className="navbaritems">
              <Link style={{ textDecoration: "none" }} to='/home'><li >HOME</li></Link>
              <Link style={{ textDecoration: "none" }} to='/menu'><li>MENU</li></Link>
              <Link style={{ textDecoration: "none" }} to=''> <li>MOBILE APP</li></Link>
              <Link style={{ textDecoration: "none" }} to='/footer'><li>CONTACT</li></Link>           
            </ul>
            <Link style={{ textDecoration: "none" }} to='/search'> <img id='searchicon' src={search} alt="" /></Link>
            <Link style={{ textDecoration: "none" }} to='/cart'><img id='storeicon' src={store} alt="" /> <span>({count})</span></Link>                     
            <Link style={{ textDecoration: "none" }} to='/signup'><button id='button'>Sign up</button></Link>                                       
        </div>
        
  </div>
  )

}

export default Navbar






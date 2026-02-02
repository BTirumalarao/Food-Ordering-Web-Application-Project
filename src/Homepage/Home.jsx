import React from 'react'
import "./Home.css";
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className='bg'>
        <div className="homedetails">
            <p id='p1'>Order Your <br /> Favourite food here</p>
            <p className='paragrap'>Choose from a dliverse menu featuring a delectable array of dishes crafted with the finest 
            ingredients and curlinary expertise Our mission is to satisfy your cravings and elevate your 
            dining experice, one delicious meat at a time. </p>
            <Link id='link' to='/menu'><button id='btn1'>View Menu</button></Link>
        </div>
    </div>
  )
}

export default Home



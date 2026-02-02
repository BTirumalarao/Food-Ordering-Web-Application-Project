import React from 'react';
import './Menu.css';
import salad from '../assets/salad.jpg';
import rolls from '../assets/rolls.jpg';
import deserts from '../assets/deserts.jpg';
import cake from '../assets/cake.jpg';
import veg from '../assets/veg.jpg';
import sandwich from '../assets/sandwich.jpg';
import pasta from '../assets/pasta.jpg';
import noodles from '../assets/noodles.jpg';


function Menu({setCategory}) {
  return (
    <div>
       <p id='para'>Explore our Menu</p>
            <p className='p1'>Choose from a dliverse menu featuring a delectable array of dishes crafted with
                 thefinest ingredients and curlinary expertise Our <br /> mission is
                 to  satisfy your cravings and elevate your dining experice, one delicious meat at a time.</p>
      <div className="menuitems-images">
        <div className="col">
          <img className='images' src={salad} alt="" onClick={() => setCategory("Salad")}/>
          <p className='imagename1'>Salad</p>
        </div>

        <div className="col">
          <img  className='images' src={rolls} alt="" onClick={() => setCategory("Rolls")}/>
          <p className='imagename2'>Rolls</p>
        </div>

        <div className="col">
          <img className='images' src={deserts} alt="" onClick={() => setCategory("Deserts")}/>
          <p className='imagename3'>Deserts</p>
        </div>

        <div className="col">
          <img className='images' src={sandwich} alt="" onClick={() => setCategory("Sandwich")}/>
          <p className='imagename4'>Sandwich</p>
        </div>

        <div className="col">
          <img className='images' src={cake} alt="" onClick={() => setCategory("Cake")}/>
          <p className='imagename5'>Cake</p>
        </div>

        <div className="col">
          <img className='images' src={veg} alt="" onClick={() => setCategory("Veg")}/>
          <p className='imagename6'>Veg</p>
        </div>

        <div className="col">
          <img className='images' src={pasta} alt="" onClick={() => setCategory("Pasta")}/>
          <p className='imagename7'>Pasta</p>
        </div>

        <div className="col">
          <img className='images' src={noodles} alt="" onClick={() => setCategory("Noodles")}/>
          <p className='imagename8'>Noodles</p>
        </div>

      </div>

    </div>
  )
}

export default Menu



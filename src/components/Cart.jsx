import React from "react";
import './Cart.css'
import leftarrow from '../assets/leftarrow.png'
import { Link } from "react-router-dom";

function Cart({ cart }) {
  return (
    <div className="cartpage">
      <div className="cartcontainer">
        <div className="arrow_title">
          <Link to='/'><img id='leftarrow' src={leftarrow} alt="" /></Link>         
          <p id="p"> Cart Details</p>
        </div>        

      {cart.length === 0 ? (
        <p id="p-1">No items in cart</p>
      ) : (
        <ul className="list-group">
          {cart.map((item, index) => (
            <li className="list-group-item" key={index}>
              <img id="cartlooimg" src={item.image} alt="" />
              <span id="span">{item.name}-₹ {item.price}</span>
            </li>
          ))}
        </ul>        
      )}
    </div>
    </div>
  );
}

export default Cart;

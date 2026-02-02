import React from 'react';
import './Signup.css';
import { Link } from 'react-router-dom';
import deletearrow from '../assets/delete.png';

function Signup() {
  return (
  <div className='signup' >
    <div className='signuppage'>

      <Link to='/'><img id='deletearrow' src={deletearrow} alt="" /></Link>
        <h5 style={{color:"red"}}>Sign Up</h5>        
        <input style={{border: "1px solid green" ,height:'35px',borderRadius:'10px'}} type="text" placeholder="Enter Your Name" /><br /><br />
        <input style={{border: "1px solid green" ,height:'35px',borderRadius:'10px'}} type="email" placeholder="Enter Your Email" /><br /><br />
        <input style={{border: "1px solid green" ,height:'35px',borderRadius:'10px'}} type="password" placeholder="Password" />
        <button id='btn'>Register</button><br /><br />
        <p>ready have an account?<Link to="/login"> Login</Link></p>
    </div>
  </div> 
  )
}

export default Signup
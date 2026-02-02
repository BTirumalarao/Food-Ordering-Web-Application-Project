import React from 'react'
import './Login.css'
import { Link } from 'react-router-dom';
import deletearrow from '../assets/delete.png';

function Login () {
  return (
    <div className='lg'>
        <div className="loginpage">

            <Link to='/'><img id='deletearrow' src={deletearrow} alt="" /></Link>
            <h4>Login</h4>            
            <input className='input1' type="email" placeholder='Email' /><br /><br />
            <input className='input1' type="password" placeholder="Password" /><br /><br />
            <button id='btn'>Login</button>
            
        </div><br /><br /><br /><br /><br />
    </div>
  )
}

export default Login


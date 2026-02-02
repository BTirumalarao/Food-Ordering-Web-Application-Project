import React from 'react'
import './Footer.css'
import facebook  from'../assets/facebook.png'
import twitter from'../assets/twitter.png'
import linkedin from '../assets/linkedin .png'

function Footer() {
  return (
    <div>
        <div className="footerpage">
            <div className="footerleftside">
                <p className='footerhead'>TiruTomato.</p>
                <p style={{color:"white"}}>Delicious meals delivered fresh to your doorstep. <br />
                Order your favorite food anytime and enjoy fast, <br /> 
                reliable service with quality you can trust.</p>
                <div className="footerleftsideimages">
                    <img id='i1' src={facebook} alt="" />
                    <img id='i1' src={twitter} alt="" />
                    <img id='i1' src={linkedin} alt="" />
                </div>

            </div>
            <div className="footermiddle">
                <p style={{color:"white",fontSize:'20PX'}}>COMPANY</p>
                <p style={{color:"white"}}>Home</p>
                <p style={{color:"white"}}>About us</p>
                <p style={{color:"white"}}>Delivery</p>
                <p style={{color:"white"}}>Privacy policy</p>
            </div>
            <div className="footerrightside">
                <p style={{color:"white",fontSize:'20PX'}}>GET IN TOUCH</p>
                <p style={{color:"white",fontSize:'20PX'}}>+91-9233556668</p>
                <p style={{color:"white",fontSize:'20PX'}}>contact@gmail.com</p>
            </div>                    
        </div>
    </div>
  )
}

export default Footer
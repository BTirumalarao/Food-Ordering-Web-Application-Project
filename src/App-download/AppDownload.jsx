import React from 'react'
import './AppDownload.css'
import google from '../assets/googleplaystore.png'
import appstore from '../assets/appstore.png'

function AppDownload() {
  return (
    <div>
      <div className="appdownloadpage">
        <p className='title'>For Better Experience Download <br /> Tiru-Tomato App</p>
        <div className="appdownloadimage">
          <img style={{width:'250px',height:'70px',marginTop:'95px'}} src={google} alt="" />
          <img   src={appstore} alt="" />

        </div>
      </div>
    </div>
  )
}

export default AppDownload
import React from 'react'
import "./AppDownload.css"
import { assets } from '../../assets/assets'

const AppDownload = () => {
  return (
    <div className='app-download text-[max(3vw,20px)] font-semibold text-center ' id='app-download'>
        <p className='text-[max(2.5vw,13px)]'>For Better Experience Download <br />Tomato App</p>
        <div className="plateforms flex justify-center gap-[max(2vw,10px)] ">
            <img src={assets.play_store} alt="play-store-icon" className='w-[max(30vw,100px)] max-w-40 cursor-pointer hover:scale-95 transition duration-300 ease-in-out '  />
            <img src={assets.app_store} alt="app-store-icon" className='w-[max(30vw,100px)] max-w-40 cursor-pointer hover:scale-95 transition duration-300 ease-in-out ' />
            
        </div>
    </div>
  )
}

export default AppDownload

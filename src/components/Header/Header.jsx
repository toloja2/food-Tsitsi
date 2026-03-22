import React from 'react'
import './Header.css'
import { assets } from '../../assets/assets'
const Header = () => {
  return (
    <div className= {`fadeInAnimation header w-full h-[34vw] my-8 mx-auto bg-[url(${assets.header_img})] bg-cover bg-center bg-no-repeat relative `} id='header'>
      <div className=' fadeI flex items-start flex-col gap-0 sm:gap-[1.4vw] absolute bottom-[10%] left-[6vw] max-w-1/2 '>
        <h2 className='text-white font-semibold text-[3vw] sm:text-xl md:text-3xl '>Order your favorite food here</h2>
        <p className='text-white text-[1.5vw]'>Choose from a diverse menu featuring a delectable array of  dishes crafted whith the finest ingredient and Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium, sunt?</p>
        <button className='btn border-0 cursor-pointer text-gray-600 p-3 bg-white text-[3vw] sm:text-xl rounded-2xl shadow-2xl hover:bg-white/90 hover:text-gray-700 hover:scale-97 transition duration-300 ease-in-out'>View Menu</button>
       </div>
    </div>
  )
}

export default Header

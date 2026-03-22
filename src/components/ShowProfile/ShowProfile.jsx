import React from 'react'
import './ShowProfile.css'
import { assets } from '../../assets/assets'

const ShowProfile = ({setShowProfile,setIsLogin,form,setForm}) => {
  const deleteAcount = ()=>{
    const users = JSON.parse(localStorage.getItem('users'))
    const exixts = users.find((u)=> u.email === form.email)
    localStorage.removeItem("users",exixts)
    setIsLogin(false)
    setShowProfile(false)
    setForm({ name: "", email: "", password: "" })
    console.log(users)
  }
  return (
    <div className='animationFadeIn fixed z-10 w-full h-full bg-black/40 backdrop-blur-[2px] grid overflow-hidden'>
        <div className="animationProfile showP flex flex-col items-center overflow-hidden h-full bg-white/90 backdrop-blur-sm gap-10 absolute right-0 top-13 sm:top-0 w-3/4 sm:w-1/3 text-[max(2vh,2px)] text-gray-500 rounded-xl rounded-br-none rounded-tr-none  font-semibold">
            <div className="flex gap-10 justify-around items-center text-black ">
                      <h2 className="font-extrabold  sm:text-xl">Your profile</h2>
                      <img
                        className="w-4 cursor-pointer hover:scale-95 transition duration-200 ease-in-out "
                        onClick={() => setShowProfile(false)}
                        src={assets.cross_icon}
                        alt=""
                        
                      />
            </div>
            <h3 className='absolute top-27  sm:top-25 text-center'>{form.email}</h3>
            <div className='text-center relative '>
                <div className='w-20 h-20 sm:w-23 sm:h-23 lg:w-25 lg:h-25 rounded-full ring-1 bg-gray-300'></div>
                <img className='absolute top-14 -right-5 lg:top-17 lg:-right-3 w-9 hover:scale-105 transition duration-300 ease-in-out' src={assets.add_icon_white} alt="add-profile-picture" title = "Add picture profil" />
            </div>

            <div className="log-out flex justify-around gap-[5vw]  sm:gap-10">
                <img onClick={()=> {setIsLogin(false),setShowProfile(false), setForm({ name: "", email: "", password: "" })}} src={assets.logout_icon} alt="log-out" className='cursor-pointer hover:scale-95 duration-300 ease-in-out transition' />
                <button onClick={()=>deleteAcount()} className='bg-red-100 ring-red-200 ring-1 btn text-red-500 rounded cursor-pointer hover:scale-95 duration-300 ease-in-out transition'>Delete Acount</button>

            </div>

        </div>
    </div>
  )
}

export default ShowProfile

import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import { useState } from 'react'
import LogInPopUp from './components/LogInPopUP/LogInPopUp'
import ShowProfile from './components/ShowProfile/ShowProfile'
const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
   const [form, setForm] = useState({
      name: "",
      email: "",
      password: "",
    });
  return (
    <>
    {showLogin ? <LogInPopUp setShowLogin={setShowLogin} setIsLogin={setIsLogin} form={form} setForm={setForm}/> : <></> }
    {showProfile ? <ShowProfile setShowProfile={setShowProfile} setIsLogin={setIsLogin} form={form} setForm={setForm}/> : <></> }
    <div className='w-full max-sm:overflow-hidden'>
      
      <Navbar setShowLogin={setShowLogin} setShowProfile={setShowProfile} isLogin={isLogin} />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/order' element={<PlaceOrder/>} />
      </Routes>
      <Footer/>
    </div>
    </>
    
  )
}

export default App

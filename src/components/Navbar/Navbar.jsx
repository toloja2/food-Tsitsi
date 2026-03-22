import React, { useContext, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../Context/StoreContext";

const Navbar = ({ setShowLogin,setShowProfile, isLogin }) => {
  const [menu, setMenu] = useState("home");
  const { getTotalCartAmount } = useContext(StoreContext);
  const navigate = useNavigate();
  return (
    <div className="navbar font-bold  -top-0.5 fixed z-50 w-full bg-white/50 backdrop-blur-[5px] flex justify-around  items-center">
      <div className=" hover:scale-95 transition duration-300 ease-in-out flex justify-center items-center">
        <a href="#header" onClick={() => navigate("/")}>
          <img
            src={assets.logo}
            alt="logo"
            className="h-4 sm:h-5 md:h-6 xl:h-7"
          />
        </a>
        {/* <h2 className="bg-orange-300 hover:bg-orange-400  rounded-full">Tsitsi</h2> */}
      </div>

      <ul className="navbar-menu hidden sm:flex list-none gap-1  text-sm md:gap-3 md:text-lg lg:gap-4 lg:text-xl xl:gap-5 text-gray-500 ">
        <a
          href="#header"
          onClick={() => {
            (setMenu("home"), navigate("/"));
          }}
          className={`${menu === "home" ? "active" : ""} cursor-pointer hover:scale-95 transition duration-300 ease-in-out`}
        >
          home
        </a>
        <a
          href="#explore-menu"
          onClick={() => {
            (setMenu("menu"), navigate("/"));
          }}
          className={`${menu === "menu" ? "active" : ""} cursor-pointer hover:scale-95 transition duration-300 ease-in-out`}
        >
          menu
        </a>
        <a
          href="#app-download"
          onClick={() => {
            (setMenu("mobile-app"), navigate("/"));
          }}
          className={`${menu === "mobile-app" ? "active" : ""} cursor-pointer hover:scale-95 transition duration-300 ease-in-out`}
        >
          mobile-app
        </a>
        <a
          href="#contact-us"
          onClick={() => {
            (setMenu("contact-us"), navigate("/"));
          }}
          className={`${menu === "contact-us" ? "active" : ""} cursor-pointer hover:scale-95 transition duration-300 ease-in-out`}
        >
          contact us
        </a>
      </ul>

      <div className="navbar-right flex items-center gap-5 ">
        {/* <i className="fas fa-search cursor-pointer hover:scale-105 transition duration-300 ease-in-out"></i> */}
        <img
          src={assets.search_icon}
          alt="icone search"
          className="sm:h-5 h-3.5 cursor-pointer hover:scale-110 transition duration-300 ease-in-out"
        />
        <div className="navbar-search-icon relative">
          <a href="#cart" onClick={() => navigate("/cart")}>
            <img
              src={assets.basket_icon}
              alt="shop icone"
              className="sm:h-5 h-3.5  cursor-pointer hover:scale-110 transition duration-300 ease-in-out"
            />
          </a>
          <div
            className={
              getTotalCartAmount() === 0
                ? ""
                : "dot absolute min-w-2.5 min-h-2.5   rounded bg-orange-400 -top-2 -right-2 cursor-pointer hover:scale-105 transition duration-300 ease-in-out"
            }
          ></div>
        </div>
        {isLogin ? <div onClick={()=> setShowProfile(true)} title="Profile" className="profile flex justify-center items-center text-center ring-1 ring-orange-300 rounded-full cursor-pointer hover:scale-105 transition duration-300 ease-in-out"><img src={assets.profile_icon} alt="profile" className="w-4 md:w-5 text-center" /></div> :<button
          onClick={() => setShowLogin(true)}
          className=" btn bg-transparent text-sm  lg:text-lg rounded  text-gray-500 ring-1 ring-orange-300 cursor-pointer  hover:scale-105 transition duration-300 ease-in-out shadow-lg"
        >
          <a href="#home">Sing In</a>
        </button>
    }
      </div>
    </div>
  );
};

export default Navbar;

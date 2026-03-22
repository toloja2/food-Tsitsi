import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate()
  return (
    <div className="footer fadeInAnimation text-gray-300 bg-black/70 flex flex-col items-center gap-1 sm:gap-9 " id="contact-us">
      <div className="w-full grid sm:grid-cols-3 gap-2 sm:gap-10 md:gap-20 lg:gap-30">
        <div className="footer-left flex flex-col items-start gap-1 sm:gap-2 md:gap-5">
          <a href="#header" onClick={()=> navigate("/")}>
          <img src={assets.logo} alt="logo" className="xl:w-60 lg:w-50 md:w-40 sm:w-30 max-sm:w-20 hover:scale-95 transition duration-300 ease-in-out" />
          </a>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
            obcaecati assumenda, dolor numquam exercitationem mollitia
            blanditiis nobis cupiditate necessitatibus dolores quo vero quod,
            sed at. Ipsa dolor omnis dolores quia.
          </p>
          <div className="icons w-10 flex gap-3">
            <img src={assets.facebook_icon} alt="facebook-icon" className="bg-blue-700 hover:bg-blue-800  hover:scale-95 transition duration-300 ease-in-out rounded-full" />
            <img src={assets.twitter_icon} alt="twiter-icon" className="bg-black/50 hover:bg-black/70 hover:scale-95 transition duration-300 ease-in-out rounded-full"  />
            <img src={assets.linkedin_icon} alt="linkdeen-icon" className=" bg-green-600 hover:bg-green-700 hover:scale-95 transition duration-300 ease-in-out rounded-full"  />
          </div>
        </div>
        <div className="footer-center flex flex-col items-start gap-0 sm:gap-2 md:gap-5 ">
            <h2 className="text-white font-semibold">COMPANY</h2>
            <ul>
        
                <li className="hover:scale-95 transition duration-300 ease-in-out"><a href="#header" onClick={()=> navigate("/")} >Home</a></li>
                <li className="hover:scale-95 transition duration-300 ease-in-out">About us</li>
                <li className="hover:scale-95 transition duration-300 ease-in-out"><a href="#delivery" onClick={()=> navigate("/order")} >Delivery</a></li>
                <li className="hover:scale-95 transition duration-300 ease-in-out">Privacy policy</li>
            </ul>
        </div>
        <div className="footer-right flex flex-col items-start gap-0 sm:gap-2 md:gap-5 ">
            <h2 className="text-white font-semibold">GET IN TOUCH</h2>
            <ul>
                <li>+261 33 25 096 07 </li>
                <li>tolojaranarijaonina2@gmail.com</li>
            </ul>
        </div>
      </div>
      <hr className="w-full h-1" />
      <p className="text-[max(2vw,10px)] sm:text-sm ">Copyright 2026 Tsitsi -- All Right Reserved</p>
    </div>
  );
};

export default Footer;

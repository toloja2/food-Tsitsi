import React from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className="explore-menu flex flex-col gap-1 sm:gap-4" id="explore-menu">
      
      <h1 className="font-semibold text-gray-600 sm:text-2xl">Explore our menu </h1>
      <p className="sm:max-w-3/5 max-sm:text-[10px] text-gray-500 ">
        Choose from a diverse menu featuring a delectable array of dishes
        crafted whith the finest ingredient and Lorem ipsum dolor sit amet,
        consectetur adipisicing elit. Laudantium, sunt?
      </p>
      <div className="flex explore-menu-list  justify-between items-center gap-8  text-center overflow-x-scroll fadeInAnimation">
        {menu_list.map((item, index) => {
          return <div onClick={()=> setCategory(prev => prev === item.menu_name ? "all" : item.menu_name )}  key={index} className="flex flex-col gap-3">
            <img src={item.menu_image} alt="image-menu" className={`${category === item.menu_name ? "border-2 border-amber-600 active " : ""} w-[7.5vw} min-w-20 cursor-pointer rounded-full hover:scale-99 transition duration-300 ease-in-out`}/>
            <p className="text-gray-500 text-[max(1.4vh,16px)] cursor-pointer ">{item.menu_name}</p>
          </div>;
        })}
      </div>

      <hr className="h-0.5 bg-gray-300 border-0  "/> 
    </div>
  );
};

export default ExploreMenu;

import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from "../../Context/StoreContext";
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({category}) => { 
    const {food_list} = useContext(StoreContext)
  return (
    
      <div className='' id='food-display'>
        <h2 className='text-[max(3vw,20px)] font-semibold '>Top dishes near you</h2>
        <div className='food-display-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 '>
            {food_list.map((item,index)=>{
                if(category =="all" || category === item.category){
                    return <FoodItem key={index} id={item._id} name={item.name} price={item.price} description={item.description} image={item.image }  />
                }
                
            })}
        </div>

      </div>
  )
}

export default FoodDisplay

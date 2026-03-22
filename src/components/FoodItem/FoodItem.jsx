import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from "../../Context/StoreContext";

const FoodItem = ({id,name,price,description,image}) => {
    // const [itemCount,setItemCount] = useState(0)
    const {cartItems,addToCart,removeFromCart } = useContext(StoreContext)
    return (
    <div className='food-item w-full rounded-xl shadow-md shadow-gray-400 fadeInAnimation transition duration-300'>
        <div className="food-item-img-container relative ">
            <img src={image} alt="food_item" className='w-full rounded-tr-xl rounded-tl-xl  '/>
            {
                !cartItems[id] ? <img onClick={()=> addToCart(id) } src={assets.add_icon_white} className='w-9 absolute bottom-4 right-4 cursor-pointer hover:scale-110 transition duration-200 ease-in-out '/>
                : <div className='addinfo absolute bottom-4 right-4 flex items-center gap-2.5 bg-white rounded-2xl '>
                    <img onClick={()=> removeFromCart(id)} src={assets.remove_icon_red} alt="" className='w-7 sm:w-9 cursor-pointer hover:scale-105 transition duration-200 ease-in-out '  />
                    <p>{cartItems[id]}</p>
                    <img onClick={()=> addToCart(id)} src={assets.add_icon_green} alt="" className='w-7 sm:w-9 cursor-pointer hover:scale-105 transition duration-200 ease-in-out ' />
                </div>
            }
        </div>
        <div className="food-item-info">
            <div className="food-item-name-ratting  flex justify-between items-center">
                <p className='text-md font-semibold '>{name}</p>
                <img src={assets.rating_starts} alt="ratting-img" className='w-15' />
            </div>
            <p className='text-gray-500 text-sm'>{description}</p>
            <p className='text-orange-500 text-lg font-semibold'>${price}</p>
        </div>
    </div>
  )
}

export default FoodItem

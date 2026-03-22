import React, { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../Context/StoreContext";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
const Cart = () => {
  const {
    food_list,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    deliveryPrice
  } = useContext(StoreContext);
  const navigate = useNavigate();
  
  return (
    <div className="cart fadeInAnimation" id="cart">
      <div className="cart-items">
        <div className="cart-title grid grid-cols-6 text-[max(1vw,14px)] text-center text-gray-500 font-bold items-center">
          <p>Items</p>
          <p className="">Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Action</p>
        </div>
        <br />
        <hr />
        {food_list.map((item) => {
          if (cartItems[item._id] > 0) {
            return (
              <div>
                <div className="grid grid-cols-6 max-sm:text-[max(1vw,10px)] text-center text-black items-center">
                  <img
                    src={item.image}
                    alt="item-image"
                    className="max-sm:w-4/5 rounded-md"
                  />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <div className=" flex  items-center gap-1 sm:gap-3 justify-center">
                    <img
                      onClick={() => removeFromCart(item._id)}
                      src={assets.remove_icon_red}
                      alt=""
                      className="w-[max(5vw,16px)] sm:w-6 md:w-7 lg:w-8 xl:w-9 cursor-pointer hover:scale-105 transition duration-200 ease-in-out "
                    />
                    <p>{cartItems[item._id]}</p>
                    <img
                      onClick={() => addToCart(item._id)}
                      src={assets.add_icon_green}
                      alt=""
                      className="w-[max(5vw,16px)] sm:w-6 md:w-7 lg:w-8 xl:w-9 cursor-pointer hover:scale-105 transition duration-200 ease-in-out "
                    />
                  </div>
                  {/* <p
                    className="cursor-pointer"
                    onClick={() => removeFromCart(item._id)}
                  >
                    X
                  </p> */}
                </div>
                <hr className="text-gray-300" />
              </div>
            );
          }
        })}
      </div>
      <div className="cart-bottom flex flex-col-reverse gap-5 sm:flex-row sm:gap-0 justify-between sm:justify-around items-center sm:items-start ">
        <div className="totals flex sm:w-1/2 flex-col gap-2">
          <h2 className="text-xl font-bold">Cart Totals</h2>
          <div>
            <div className="cart-total-details flex justify-between text-gray-500  ">
              <p className="font-semibold">Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr className="text-gray-400" />
            <div className="cart-total-details flex justify-between text-gray-500 ">
              <p className="font-semibold">Delivery fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : deliveryPrice}</p>
            </div>
            <hr className="text-gray-400" />
            <div className="cart-total-details flex justify-between text-gray-500 ">
              <b className="font-semibold">Total</b>
              <b>
                $
                {getTotalCartAmount() === 0
                  ? 0
                  : getTotalCartAmount() + deliveryPrice}
              </b>
            </div>
          </div>
          <button onClick={()=> navigate("/order")} className="bg-amber-600 border-0 font-semibold text-white rounded-lg hover:shadow-olive-400 hover:shadow-md hover:scale-95 duration-300 boutton cursor-pointer">
            PROCEED TO CHECKOUT
          </button>
        </div>
        <div className="card-promo sm:w-2/5">
          <p>If you have a promo code, enter it here</p>
          <div className="flex justify-between bg-white/5 rounded-sm md:w-7/10">
            <input
              className="outline-0 font-semibold text-gray-500 bg-transparent"
              type="text"
              placeholder="Promo code"
            />
            <button className="bg-black border-0 font-semibold text-white rounded-lg hover:shadow-olive-400 hover:shadow-md hover:scale-95 duration-300 boutton cursor-pointer">
              Submmit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

import React, {useContext} from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../Context/StoreContext";

const PlaceOrder = () => {
  const {
      getTotalCartAmount,
      deliveryPrice
    } = useContext(StoreContext);
  return (
    <form className="placeorder fadeInAnimation flex flex-col md:flex-row md:justify-around md:items-start max-sm:gap-3  items-center " id="delivery">
      <div className="placeorder-left">
        <p className="text-xl font-bold">Delivery Information</p>
        <div className="multy-fields flex max-sm:flex-col justify-between sm:gap-3">
          <input type="text" placeholder="First Name" className="ring-1 rounded  focus:ring-blue-600 " required/>
          <input type="text" placeholder="Last Name" className="ring-1 rounded  focus:ring-blue-600 " />
        </div>
        <input type="text" placeholder="Email" className="w-full ring-1 rounded  focus:ring-blue-600" required/>
        <input type="text" placeholder="Street" className="w-full ring-1 rounded  focus:ring-blue-600" required/>
        <div className="multy-fields flex max-sm:flex-col justify-between sm:gap-3">
          <input type="text" placeholder="City" className="ring-1 rounded  focus:ring-blue-600 "/>
          <input type="text" placeholder="State" className="ring-1 rounded  focus:ring-blue-600 "/>
        </div>
        <div className="multy-fields max-sm:flex-col flex justify-between sm:gap-3">
          <input type="text" placeholder="Zip code" className="ring-1 rounded  focus:ring-blue-600 "/>
          <input type="text" placeholder="Country" className="ring-1 rounded  focus:ring-blue-600 "/>
        </div>
        <input type="number" placeholder="Phone" className="w-full ring-1 rounded  focus:ring-blue-600" required/>
      </div>
      <div className="flex flex-col-reverse gap-5 sm:flex-row sm:gap-0 justify-between sm:justify-around items-center sm:items-start ">
        <div className=" flex flex-col gap-2">
          <h2 className="text-xl font-bold">Cart Totals</h2>
          <div>
            <div className=" flex justify-between text-gray-500  ">
              <p className="font-semibold">Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr className="text-gray-400" />
            <div className=" flex justify-between text-gray-500 ">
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
          <button
            className="bg-amber-600 border-0 font-semibold text-white rounded-lg hover:shadow-olive-400 hover:shadow-md hover:scale-95 duration-300 boutton cursor-pointer"
          >
            PROCEED TO PAYEMENT
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;

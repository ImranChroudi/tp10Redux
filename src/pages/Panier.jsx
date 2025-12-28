import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkout, increaseQuantity } from "../redux/ActionsCreators";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();


  const totalPrice = useSelector((state) => state.cart.totalPrice);

  const handleChaeckOut = ()=>{
    dispatch(checkout());
    alert("Merci pour votre achat");
    navigate("/products");
  }
  
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Panier</h1>

      <div className="flex gap-3 md:flex-row flex-col">
        {/* Cart List */}
        <div className="space-y-4 flex-1">
          {/* Cart Item 1 */}
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt="Produit"
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="text-left ml-3">
                    <h2 className="font-semibold text-gray-800">
                     {item.name}
                    </h2>
                    <p className="text-gray-500">Catégorie : {item.category}</p>
                    <p className="text-green-600 font-bold mt-1">{item.price} DH</p>
                  </div>
                </div>

                {/* Quantity */}
                <input
                  type="number"
                  defaultValue={item.quantity}
                  onChange={()=>{dispatch(increaseQuantity(item))}}
                  min={1}
                  className="w-16 px-2 py-1 border rounded-md text-center"
                />
              </div>
            ))
          ) : (
            <p>Votre panier est vide.</p>
          )}
        </div>

        <div className="w-[30%]">
          {/* Total */}
          <div className="mt-6 bg-white p-4 rounded-lg shadow-md flex justify-between font-bold text-gray-800">
            <span>Total :</span>
            <span>{totalPrice ? totalPrice : 0} DH</span>
          </div>

          {/* Checkout Button */}
          <button 
            onClick={()=>{handleChaeckOut()}}
            disabled={cartItems && cartItems.length === 0}
            className="mt-4 w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition">
            Passer à la caisse
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

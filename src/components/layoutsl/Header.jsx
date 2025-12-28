import React from "react";
import { FaCartShopping } from "react-icons/fa6";

import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../../redux/ActionsCreators";

const Header = () => {
  const dispatch = useDispatch();
  const cartItemsLength = useSelector((state) => state.cart.cartItems.length);
  return (
    <header className=" w-full py-5 bg-blue/80">
      <nav className="flex w-full justify-between items-center">
        <div className="cursor-pointer">
          <h5 className="text-[35px]">
           <Link to={"/"}>
             Vendre<i className=" font-bold text-green-500">Rapide</i>
           </Link>
          </h5>
        </div>
        <div className="flex items-center text-primary  gap-3">
          <Link to={"/about"}>À propos</Link>
          <Link to={"/products"}>Produits</Link>
        </div>
        <div className="flex items-center gap-7">
          <div className="relative">
            <span className="text-white absolute bg-red-500 rounded-full top-[-10px] right-[-10px] w-5 h-5 flex justify-center items-center">
              {cartItemsLength}
            </span>

            <Link to={"/cart"}>
              <FaCartShopping className="text-2xl" />
            </Link>
          </div>
          <Link
            className="px-4 py-4 bg-red-500 text-white rounded-md"
            to="/login"
          >
            <button onClick={() => dispatch(logout())}>Déconnexion</button>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;

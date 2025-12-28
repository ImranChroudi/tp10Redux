import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { addToCart } from "../redux/ActionsCreators";
// import { addToCart } from "../redux/ActionsCreators";

const ProductDetails = () => {
  const dispatch = useDispatch();
  const {id} = useParams();
  const product = useSelector((state) => state.products.products.find((product) => product.id === parseInt(id)));
  
  console.log(product)
  return (
    <div className="min-h-screen p-8   w-full">
      <div className="rounded-lg  w-full  grid md:grid-cols-2 gap-6">

        {/* Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-100 rounded-md"
          />
        </div>

        {/* Infos */}
        <div className="flex flex-col items-start justify-between">
          <div className="text-left">
            <h1 className="text-2xl font-bold text-gray-800">
              {product.name}
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Catégorie : {product.category}
            </p>

            <p className="text-gray-600 mt-4">
              {product.description}
            </p>

            <p className="text-green-600 text-xl font-bold mt-6">
              <span className="">Price : </span>
              {product.price} DH
            </p>
          </div>

          {/* Actions */}
          <div className="flex w-full gap-3 mt-6">
            <button
              onClick={() => dispatch(addToCart(product))}
              className="flex-1 bg-green-500 text-white py-3 rounded-md hover:bg-green-600 transition"
            >
              Ajouter au panier
            </button>

            <Link
              to="/products"
              className="flex-1 text-center bg-gray-200 text-gray-800 py-3 rounded-md hover:bg-gray-300 transition"
            >
              Retour à la liste
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

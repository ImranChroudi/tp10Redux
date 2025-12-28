import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  fetchProductByCategory,
  fetchProductByHighPrice,
  fetchProducts,
} from "../redux/ActionsCreators";
import { Link } from "react-router-dom";

const Products = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.products.isLoading);

 
  if (isLoading) {
    //dispatch(fetchProducts());
    return <div>Loading...</div>;
  }

  const maxPrice = useSelector((state) => state.products.maxPrice);
  const products = useSelector((state) => state.products.products);
  const filteredProducts = useSelector(
    (state) => state.products.filteredProducts
  );

  console.log("products", products);
  const categories = useSelector((state) => state.products.categories);

  console.log("Products from Redux here: ", products);
  return (
    <div className="min-h-screen  p-8">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-2xl font-bold text-gray-800">Liste des Produits</h4>

        <div className="flex items-center gap-3">
          <div className=" text-gray-600">
            Total des produits :
            <span className="font-semibold ml-2 bg-green-500 px-3 py-2 rounded-md text-gray-800">
              {filteredProducts.length || products.length || 0}
            </span>
          </div>
          <Link
            to="/addproduct"
            className="bg-green-500 px-4 py-2 rounded-md hover:bg-green-600 transition"
          >
            Créer un produit
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-12 grid-cols-1 gap-6 mb-6">
        <div className="col-span-3 sticky top-0 space-y-2 ">
          <div className="w-full">
            <select
              onChange={(e) => {
                console.log("Selected category: ", e.target.value);
                dispatch(fetchProductByCategory(e.target.value.trim()));
              }}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Charcher par Categorie</option>
              {categories.length > 0 ? (
                categories.map((category, index) => (
                  <option key={index} value={category}>
                    {category}
                  </option>
                ))
              ) : (
                <option value="">Aucune catégorie disponible</option>
              )}
            </select>
          </div>
          <div>
            <button
              onClick={() => {
                dispatch(fetchProductByHighPrice());
              }}
              className={`${
                maxPrice
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-800"
              } w-full py-2 rounded-md hover:bg-green-600 transition`}
            >
              High Price
            </button>
          </div>
        </div>

        <div className="col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-2">
          {products?.length > 0 && filteredProducts.length === 0
            ? products.map((product) => (
                <div className="bg-white p-2 rounded-lg shadow-md overflow-hidden">
                  <img
                    src={product.image}
                    alt="Produit"
                    className="w-full h-40 object-cover"
                  />

                  <div>
                    <div className="flex flex-col items-start">
                      <h2 className="text-lg font-semibold text-gray-800">
                        {product.name}
                      </h2>

                      <p className="text-sm text-gray-500 mt-1">
                        Catégorie : {product.category}
                      </p>

                      <p className="text-green-600 font-bold mt-2">
                        {product.price} DH
                      </p>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => {
                          dispatch(addToCart(product));
                        }}
                        className="flex-1 bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
                      >
                        Ajouter
                      </button>

                      <Link className="flex-1" to={`/products/${product.id}`}>
                        <button className=" w-full bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 transition">
                          Détail
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            : null}

          {filteredProducts.length === 0 && products.length === 0 && (
            <p className="text-gray-500">Aucun produit disponible.</p>
          )}

          {filteredProducts.length > 0
            ? filteredProducts.map((product) => (
                <div className="bg-white p-2 rounded-lg shadow-md overflow-hidden">
                  <img
                    src={product.image}
                    alt="Produit"
                    className="w-full h-40 object-cover"
                  />

                  <div>
                    <div className="flex flex-col items-start">
                      <h2 className="text-lg font-semibold text-gray-800">
                        {product.name}
                      </h2>

                      <p className="text-sm text-gray-500 mt-1">
                        Catégorie : {product.category}
                      </p>

                      <p className="text-green-600 font-bold mt-2">
                        {product.price} DH
                      </p>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => {
                          dispatch(addToCart(product));
                        }}
                        className="flex-1 bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
                      >
                        Ajouter
                      </button>

                      <button className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 transition">
                        Détail
                      </button>
                    </div>
                  </div>
                </div>
              ))
            : null}
        </div>
      </div>
    </div>
  );
};

export default Products;

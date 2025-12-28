import React, { useState } from "react";
import { GoArrowLeft } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addProduct } from "../redux/ActionsCreators";

const AddProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const categories = useSelector((state) => state.products.categories);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: null,
  });
  const [errors, setErrors] = useState({});

  const handleImageChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      image: URL.createObjectURL(e.target.files[0]),
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("Submitting product:", formData);

    if (formData.name === "") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        name: "Le nom du produit est requis",
      }));
      return;
    }
    if (formData.description === "") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        description: "La description du produit est requise",
      }));
      return;
    }
    if (formData.price === "") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        price: "Le prix du produit est requis",
      }));
      return;
    }
    if (formData.category === "") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        category: "La catégorie du produit est requise",
      }));
      return;
    }
    if (!formData.image) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        image: "L'image du produit est requise",
      }));
      return;
    }

    console.log("Submitting product:", formData);

    // Dispatch action to add product
    dispatch(addProduct(formData));
    // navigate to products page after adding product
    navigate("/products");
  };
  const inputStyle =
    "px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400";

  return (
    <div className="min-h-screen relative flex justify-center p-8">
      <div className="absolute left-3 top-5 flex items-center">
        <Link to="/products">
          <button className="text-3xl flex items-center gap-3 font-semibold">
            <GoArrowLeft /> Back to Products
          </button>
        </Link>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md max-h-max w-full max-w-md mx-auto mt-10 space-y-4">
        <div className="flex flex-col">
          <label htmlFor="name" className="text-left font-medium">
            Name :
          </label>
          <input
            type="text"
            onChange={handleChange}
            id="name"
            name="name"
            className={inputStyle}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="description" className="text-left font-medium">
            Description :
          </label>
          <textarea
            id="description"
            name="description"
            rows="3"
            onChange={handleChange}
            className={inputStyle}
          />

          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="price" className="text-left font-medium">
            Price :
          </label>
          <input
            type="number"
            id="price"
            name="price"
            onChange={handleChange}
            className={inputStyle}
          />
        </div>

        <div className="flex flex-col">
          {categories && categories.length > 0 ? (
            <>
              <label htmlFor="category" className="text-left font-medium">
                Category :
              </label>
              <select
                id="category"
                name="category"
                onChange={handleChange}
                className={inputStyle}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </>
          ) : (
            <p>Loading categories...</p>
          )}
          {errors.category && (
            <p className="text-red-500 text-sm mt-1">{errors.category}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="image" className="text-left font-medium">
            Image :
          </label>
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            className={inputStyle}
            onChange={handleImageChange}
          />
          {errors.image && (
            <p className="text-red-500 text-sm mt-1">{errors.image}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            handleSubmit();
          }}
          className="w-full mt-4 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
        >
          Add Product
        </button>
      </div>
    </div>
  );
};

export default AddProduct;

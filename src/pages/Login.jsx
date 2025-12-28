import React, {  useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {  loginUser } from "../redux/ActionsCreators";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

    const dispatch = useDispatch();
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    
    const [errors , setErrors] = useState({});
    const navigate = useNavigate();

   useEffect(() => {
       navigate(isAuthenticated ? "/" : "/login");
   }, [isAuthenticated]);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    const handleSubmit = () => {
        if(formData.email === "") {
            setErrors((prevErrors) => ({
                ...prevErrors,
                email: "L'email est requis",
            }));
            return 
        }
        if(formData.password === "") {
            setErrors((prevErrors) => ({
                ...prevErrors,
                password: "Le mot de passe est requis",
            }));
            return
        }

        dispatch(loginUser(formData));
        
    }



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Connexion
        </h3>

        {/* Username */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">
            Nom d’utilisateur
          </label>
          <input
            type="text"
            name="email"
            onChange={handleChange}
            placeholder="Entrez votre nom"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          {
            errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )   
          }
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-1">
            Mot de passe
          </label>
          <input
            type="password"
            name="password"
            onChange={handleChange}
            placeholder="Entrez votre mot de passe"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
          />{
            errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )
          }
        </div>

        {/* Login Button */}
        <button
        onClick={handleSubmit}
          className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
        >
          Se connecter
        </button>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-600 mt-4">
          Si vous n’êtes pas inscrit,{" "}
          <Link to="/register" className="text-green-500 hover:underline font-medium">
            inscrivez-vous maintenant !!!
          </Link>
        </p>
      </div>

    </div>
  );
};

export default Login;

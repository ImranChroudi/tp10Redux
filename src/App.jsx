import "./App.css";
import Header from "./components/layoutsl/Header";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Panier";
import ProductDetails from "./pages/ProductDetails";
import { fetchProducts, stockCategories } from "./redux/ActionsCreators";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

function App() {
  const currentUrl = useLocation().pathname;
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

 
  useEffect(()=>{
    if(!isAuthenticated){
      navigate("/login");
    }
  }, [isAuthenticated])
  useEffect(()=>{
    dispatch(fetchProducts());
  } , [])



  return (
    <main>
      {currentUrl !== "/login" && currentUrl !== "/register" ? (
        <Header />
      ) : null}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/addproduct" element={<AddProduct />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </main>
  );
}

export default App;

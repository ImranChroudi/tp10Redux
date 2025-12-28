import axios from "axios";


export const checkAuth = () => {
    return ({
        type: "CHECK_AUTH",
    });
};

export const loginUser = (user) => {
   
    return ({
        type: "LOGIN",
        payload: user,
    });
}

export const registerUser = (user) => {
    console.log(user)
    return ({
        type: "REGISTER",
        payload: user,
    });
}

export const logout = () => {
    return ({
        type: "LOGOUT",
    });
}

export const addProduct = (product) => {
    console.log(product)
    return ({
        type: "ADD_PRODUCT",
        payload: product,
    });
}

export const addToCart = (product) => {
    console.log(product)
    return ({
        type: "ADD_TO_CART",
        payload: product,
    });
}

export const stockProducts = (products) => {
    return ({
        type: "STOCK_PRODUCTS",
        payload: products,
    });
}

export const stockCategories = (categories) => {
    return ({
        type: "STOCK_CATEGORIES",
        payload: categories,
    });
}

export const fetchProductByCategory = (category) => {
    console.log(category)
    return ({
        type: "FILTER_PRODUCTS_BY_CATEGORY",
        payload: category,
    });
}

export const fetchProductByHighPrice = () => {
    return ({
        type: "FILTER_PRODUCTS_BY_HIGH_PRICE",
    });
}

export const fetchProductsRequest = () => {
    return ({
        type: "FETCH_PRODUCTS_REQUEST",
    });
}

export const fetchProductsSuccess = (products) => {
    return ({
        type: "FETCH_PRODUCTS_SUCCESS",
        payload: products,
    });
}

export const fetchProductsFailure = (error) => {
    return ({
        type: "FETCH_PRODUCTS_ERROR",
        payload: error,
    });
}


export const fetchProducts =() => {
    
    return function(dispatch){
        dispatch(fetchProductsRequest())
        axios.get("https://api.escuelajs.co/api/v1/products")
        .then((res) => {
            dispatch(fetchProductsSuccess(res.data))
        })
        .catch((err) => {
            dispatch(fetchProductsFailure(err.message))
        })
    }
}

export const checkout = ()=>{
    return ({
        type: "CHECKOUT",
    });
}

export const clearCart = ()=>{
    return ({
        type: "EMPTY_CART",
    });
}

export const increaseQuantity = (product)=>{
    return ({
        type: "INCREASE_QUANTITY",
        payload: product,
    });
}

export const decreaseQuantity = (product)=>{
    return ({
        type: "DECREASE_QUANTITY",
        payload: product,
    });
}




import { compose } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  filteredProducts: [],
  isLoading: false,
  error: null,
  categories: [],
  selectedCategory: "all", //pour le filter par categorie
  maxPrice: false,
};

export const productsReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_PRODUCT":
      return {
        ...state,
        products: [...state.products, {
            id : new Date().getTime(),
            ...action.payload
        }],
    }
    case "FETCH_PRODUCTS_REQUEST": 
      return {
        ...state,
        loading: true,
        error: null,
      };
    case "FETCH_PRODUCTS_SUCCESS":

       const data = action.payload.map((product) => ({
          id: product.id,
          name: product.title,
          description: product.description,
          price: product.price,
          category: product.category.name,
          image:
            product.images.length > 0
              ? product.images[0]
              : product.categories.image,
        }));

      return {
        ...state,
        loading: false,
        products: data,
        categories : [...new Set(data.map((product) => product.category))],
    }
    case "FETCH_PRODUCTS_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case "STOCK_PRODUCTS":
      return {
        ...state,
        products: action.payload
    }
    case "STOCK_CATEGORIES":
      return {
        ...state,
        categories: action.payload
    }
   
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case "FILTER_PRODUCTS_BY_CATEGORY":
        
      return {
        ...state,
        filteredProducts: state.products.filter(
          (product) => product.category === action.payload
        ),
        selectedCategory: action.payload,
      };
    case "FILTER_PRODUCTS_BY_HIGH_PRICE":
        console.log(state.maxPrice)
      if(state.maxPrice){
          return{
              ...state,
              filteredProducts: [],
              maxPrice : false
          }
      }
      return {
        ...state,
        filteredProducts: state.products.sort((a, b) => b.price - a.price),
        maxPrice: true,
      };
     
    default:
      return state; 
  }
};

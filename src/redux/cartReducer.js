const initialState = {
    totalPrice : 0,
    totalQuantity : 0,
    cartItems : []
}

export const cartReducer = (state = initialState, action) => {
    switch(action.type){
        case "ADD_TO_CART":{
            const productInCart = state.cartItems.find((item) => item.id === action.payload.id)

            if(productInCart){
                return {
                    ...state,
                    totalPrice : state.totalPrice + (action.payload.price * productInCart.quantity + 1),
                    cartItems: state.cartItems.map((item) => item.id === productInCart.id ? {...productInCart, quantity: productInCart.quantity + 1} : item)
                }
            }
            return {
                ...state,
                totalPrice : state.totalPrice + action.payload.price,
               cartItems : [...state.cartItems, {...action.payload , quantity : 1}]
            }
        }
        case "REMOVE_FROM_CART":{
            return {
                ...state,
                cartItems: state.cartItems.filter((item) => item.id !== action.payload.id)
            }
        }
         case "CHECKOUT":
        {
            return {
                ...state,
                cartItems : [],
                totalPrice : 0
            }
        }
        case "INCREASE_QUANTITY" : 
        return {
            ...state,
            cartItems: state.cartItems.map((item) => item.id === action.payload.id ? {...item, quantity : item.quantity + 1} : item),
            totalPrice : state.totalPrice + action.payload.price
        }
        case "DECREASE_QUANTITY" : 
        return {
            ...state,
            cartItems: state.cartItems.map((item) => item.id === action.payload.id ? {...item, quantity : item.quantity - 1} : item),
            totalPrice : state.totalPrice - action.payload.price
        }
        case "REMOVE_PRODUCT" : 
        return {
            ...state,
            cartItems: state.cartItems.filter((item) => item.id !== action.payload.id),
            totalPrice : state.totalPrice - (action.payload.price * action.payload.quantity)
        }
        case "EMPTY_CART" : 
        return {
            ...state,
            cartItems : [],
            totalPrice : 0
        }
        default: {
            return state
        }
    }
}
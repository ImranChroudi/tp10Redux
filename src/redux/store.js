import { applyMiddleware, createStore , combineReducers } from "redux";
import { authReducer } from "./authReducer";
import { productsReducer } from "./productsReducer";
import loggerMiddleware from "./loggerMiddleware";
import  { thunk}  from "redux-thunk";
import { cartReducer } from "./cartReducer";
import { fetchProducts } from "./ActionsCreators";

const middlewares = [thunk , loggerMiddleware];
const rootReducer = combineReducers({
    cart: cartReducer,
    auth: authReducer,
    products: productsReducer,

})


const store = createStore(rootReducer , applyMiddleware(...middlewares));
store.subscribe(() => {
    console.log(store.getState());
})
export default store
import { combineReducers } from "redux";
import cartReducer from "./cart/cart.reducer";
import productsReducer from "./producs/products.reducer";
import userReducer from "./user/user.reducer";

const rootReducer = combineReducers({
  cart: cartReducer,
  products: productsReducer,
  user: userReducer,
});

export default rootReducer;

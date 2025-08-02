import { RootState } from "../store"; 
import { CartItem } from "./cartSlice";

export const selectCartItems = (state: RootState): CartItem[] => state.cart.items;

export const selectCartCount = (state: RootState): number =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state: RootState): number =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

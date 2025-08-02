import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem } from "./cartSlice";
import { RootState } from "../store"; 

export interface Order {
  id: string; 
  fullName: string;
  address: string;
  phone: string;
  items: CartItem[];
  total: number;
  createdAt: string; 
}

interface OrderState {
  orders: Order[];
}

const initialState: OrderState = {
  orders: [],
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.push(action.payload);
    },
  },
});

export const { addOrder } = orderSlice.actions;
export default orderSlice.reducer;

// Selectors
export const selectOrders = (state: RootState) => state.order.orders;
export const selectOrderById = (state: RootState, id: string) =>
  state.order.orders.find((o) => o.id === id);

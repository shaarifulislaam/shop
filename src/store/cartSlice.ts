import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/app/types/product";

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const LOCAL_KEY = "redux_cart";

const loadFromStorage = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
};

const saveToStorage = (items: CartItem[]) => {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  } catch {}
};

const initialState: CartState = {
  items: typeof window !== "undefined" ? loadFromStorage() : [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addOrUpdateItem: (state, action: PayloadAction<{ product: Product; quantity?: number }>) => {
      const { product, quantity = 1 } = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ ...product, quantity });
      }
      saveToStorage(state.items);
    },
    setQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const it = state.items.find((i) => i.id === action.payload.id);
      if (it) {
        it.quantity = Math.max(1, action.payload.quantity);
        saveToStorage(state.items);
      }
    },
    removeItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      saveToStorage(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveToStorage(state.items);
    },
  },
});

export const { addOrUpdateItem, setQuantity, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

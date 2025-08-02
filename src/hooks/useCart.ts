import { useCallback, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store";
import {
  addOrUpdateItem,
  setQuantity,
  removeItem,
  clearCart,
  CartItem,
} from "@/store/cartSlice";
import type { Product } from "@/app/types/product";

export function useCart() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.cart.items);

  const subtotal = useMemo(
    () => items.reduce((sum, it) => sum + it.price * it.quantity, 0),
    [items]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity, 0),
    [items]
  );

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      dispatch(addOrUpdateItem({ product, quantity }));
    },
    [dispatch]
  );

  const updateQuantity = useCallback(
    (id: number, quantity: number) => {
      dispatch(setQuantity({ id, quantity }));
    },
    [dispatch]
  );

  const remove = useCallback(
    (id: number) => {
      dispatch(removeItem(id));
    },
    [dispatch]
  );

  const clear = useCallback(() => {
    dispatch(clearCart());
  }, [dispatch]);

  return {
    items,
    subtotal,
    totalItems,
    addToCart,
    updateQuantity,
    remove,
    clear,
  };
}

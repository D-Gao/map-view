/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface CartItem {
  id: string; // Shopify CartLine ID
  merchandiseId: string; // Shopify ProductVariant ID
  title: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartState {
  cart: CartItem[];
  cartId: string | null;
  checkoutUrl: string | null;
  loading: boolean;
  error: string | null;
}

interface CartActions {
  initializeCart: () => Promise<void>;
  addToCart: (
    merchandiseId: string,
    quantity: number,
    itemDetails: Omit<CartItem, 'id' | 'merchandiseId' | 'quantity'>
  ) => Promise<void>;
  removeFromCart: (lineId: string) => Promise<void>;
  updateQuantity: (lineId: string, newQuantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  linkCartToCustomer: (customerAccessToken: string) => Promise<void>;
  _updateLocalCartState: (shopifyCart: any) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      cartId: null,
      checkoutUrl: null,
      loading: false,
      error: null,
    }),
    {
      name: 'shopify-cart-storage', // unique name
      storage: createJSONStorage(() => localStorage), // Use localStorage
      partialize: (state) => ({ cartId: state.cartId, checkoutUrl: state.checkoutUrl }), // Only persist cartId and checkoutUrl
    }
  )
);

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define the shape of a cart item
interface CartItem {
  id: number;
  name: string;
}

// Define the shape of the cart slice state
interface CartState {
  items: CartItem[];
  isLoading: boolean;
  error: string | null;
}

// Initial state
const initialState: CartState = {
  items: [],
  isLoading: false,
  error: null,
};

// Create a slice of the store
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    setCart(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
    },
    addItem(state, action: PayloadAction<CartItem>) {
      state.items.push(action.payload);
    },
    deleteItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    mergeCart(state, action: PayloadAction<CartItem[]>) {
      state.items = [...state.items, ...action.payload];
    },
  },
});

export const { setLoading, setError, setCart, addItem, deleteItem, clearCart, mergeCart } =
  cartSlice.actions;

export default cartSlice.reducer;

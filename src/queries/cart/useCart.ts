import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { setLoading, setError, addItem, deleteItem, clearCart, mergeCart } from '@/redux/cart/cart';

// Define the type for cart items
interface CartItem {
  id: number;
  name: string;
}

// Define API calls (replace with actual API calls)
const addToCartAPI = async (item: CartItem): Promise<CartItem> => {
  return new Promise((resolve) => setTimeout(() => resolve(item), 1000));
};

const deleteFromCartAPI = async (itemId: number): Promise<number> => {
  return new Promise((resolve) => setTimeout(() => resolve(itemId), 1000));
};

const clearCartAPI = async (): Promise<void> => {
  return new Promise((resolve) => setTimeout(() => resolve(), 1000));
};

const mergeCartAPI = async (items: CartItem[]): Promise<CartItem[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(items), 1000));
};

export const useCartActions = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const { mutate: addToCart } = useMutation(addToCartAPI, {
    onMutate: () => {
      dispatch(setLoading(true));
    },
    onSuccess: (data) => {
      dispatch(addItem(data));
      dispatch(setLoading(false));
    },
    onError: (error: any) => {
      dispatch(setError(error.message));
      dispatch(setLoading(false));
    },
  });

  const { mutate: deleteItemFromCart } = useMutation(deleteFromCartAPI, {
    onMutate: () => {
      dispatch(setLoading(true));
    },
    onSuccess: (data) => {
      dispatch(deleteItem(data));
      dispatch(setLoading(false));
    },
    onError: (error: any) => {
      dispatch(setError(error.message));
      dispatch(setLoading(false));
    },
  });

  const { mutate: clearCart } = useMutation(clearCartAPI, {
    onMutate: () => {
      dispatch(setLoading(true));
    },
    onSuccess: () => {
      dispatch(clearCart());
      dispatch(setLoading(false));
    },
    onError: (error: any) => {
      dispatch(setError(error.message));
      dispatch(setLoading(false));
    },
  });

  const { mutate: mergeCart } = useMutation(mergeCartAPI, {
    onMutate: () => {
      dispatch(setLoading(true));
    },
    onSuccess: (data) => {
      dispatch(mergeCart(data));
      dispatch(setLoading(false));
    },
    onError: (error: any) => {
      dispatch(setError(error.message));
      dispatch(setLoading(false));
    },
  });

  return {
    addToCart,
    deleteItemFromCart,
    clearCart,
    mergeCart,
  };
};

'use client'

import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import { combineReducers } from 'redux'


import authReducer from './auth/authSlice'
import cartReducer from './cart/cartSlice'
import loadingReducer from './loading/loadingSlice'
import orderReducer from './order/orderSlice'
import themeSlice from './themeSlice'
import modalSlice from './modal/modalSlice'
import productOption from './product/productOptionsSlice'

const rootReducer = combineReducers({
  theme: themeSlice,
  auth: authReducer,
  cart: cartReducer,
  loading: loadingReducer,
  order: orderReducer,
  modal: modalSlice,
  productOption,
})


export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
     
      serializableCheck: true,
      immutableCheck: true,
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector


export default store

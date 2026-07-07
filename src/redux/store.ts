'use client'
import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import { combineReducers } from 'redux'
import { persistReducer, persistStore } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import authReducer from './auth/authSlice'
import authParamsReducer from './auth/authParamsSlice'
import cartReducer from './cart/cartSlice'
import loadingReducer from './loading/loadingSlice'
import orderReducer from './order/orderSlice'
import themeSlice from './themeSlice'
import modalSlice from './modal/modalSlice'
import productOption from './product/productOptionsSlice'
import ticketSlice from './ticket/ticketSlice'
import productListCartDirectionSlice from './productListCartDirection/productListCartDirectionSlice'

const rootReducer = combineReducers({
    theme: themeSlice,
    ticket: ticketSlice,
    auth: authReducer,
    authParams: authParamsReducer,
    cart: cartReducer,
    loading: loadingReducer,
    order: orderReducer,
    modal: modalSlice,
    productOption,
    productListCartDirection: productListCartDirectionSlice,
})

const persistConfig = {
    key: 'root',
    storage,
    blacklist: ['cart', 'modal', 'ticket', 'loading', 'productOption', 'authParams'],
}

const persistedRootReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
    reducer: persistedRootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST'],
                ignoredPaths: ['_persist.register'],
            },
            immutableCheck: true,
        }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

export const persistor = persistStore(store)

export default store

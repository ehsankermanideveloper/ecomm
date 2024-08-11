// store/store.ts
import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import { combineReducers } from 'redux'
import { persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import themeSlice from './themeSlice'
import authReducer from './auth/authSlice'
import cartReducer from './cart/cartSlice'

const rootReducer = combineReducers({
    theme: themeSlice,
    auth: authReducer,
    cart: cartReducer,
})

const persistConfig = {
    key: 'root',
    storage,
    blacklist: ['auth'], // Ensure auth is not persisted if not desired
}

const persistedRootReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
    reducer: persistedRootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
            immutableCheck: false,
        }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// Use throughout your app instead of plain useDispatch and useSelector
export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

export default store

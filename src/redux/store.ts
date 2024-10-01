// store/store.ts
import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import { combineReducers } from 'redux'
import { persistReducer, persistStore } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import themeSlice from './themeSlice'
import authReducer from './auth/authSlice'
import cartReducer from './cart/cartSlice'
import loadingReducer from './loading/loadingSlice'
import orderReducer from './order/orderSlice'

const rootReducer = combineReducers({
    theme: themeSlice,
    auth: authReducer,
    cart: cartReducer,
    loading: loadingReducer,
    order: orderReducer,
})

const persistConfig = {
    key: 'root',
    storage,
    blacklist: ['auth','cart'],
}

const persistedRootReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
    reducer: persistedRootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types
                ignoredActions: ['persist/PERSIST'],
                // Optionally ignore paths in the state
                ignoredPaths: ['_persist.register'], // if needed
            },
            immutableCheck: true,
        }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// Use throughout your app instead of plain useDispatch and useSelector
export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

export const persistor = persistStore(store)

export default store

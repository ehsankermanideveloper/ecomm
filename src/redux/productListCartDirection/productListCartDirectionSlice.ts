'use client'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'
import { ProductDirection } from '@/components/productList/products/ChangeProductDirectionItem'

interface productListCartDirectionState {
    productListCartDirection: ProductDirection
}

const initialState: productListCartDirectionState = {
    productListCartDirection: 'horizontal',
}

export const productListCartDirectionSlice = createSlice({
    name: 'loading',
    initialState,
    reducers: {
        setProductListCartDirection: (
            state,
            action: PayloadAction<ProductDirection>
        ) => {
            state.productListCartDirection = action.payload
        },
    },
})

export const { setProductListCartDirection } =
    productListCartDirectionSlice.actions

export const selectProductListCartDirection = (state: RootState) =>
    state.productListCartDirection.productListCartDirection

export default productListCartDirectionSlice.reducer

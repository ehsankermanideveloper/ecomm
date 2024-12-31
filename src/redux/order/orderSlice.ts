'use client'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'

const initialState = {
    repurchase: false,
}

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        setRepurchase: (state, action: PayloadAction<boolean>) => {
            state.repurchase = action.payload
        },
    },
})

export const { setRepurchase } = orderSlice.actions

export const selectOrder = (state: RootState) => state.order

export default orderSlice.reducer

'use client'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'


interface LoadingState {
    isLoading: boolean
}

const initialState: LoadingState = {
    isLoading: false,
}

export const loadingSlice = createSlice({
    name: 'loading',
    initialState,
    reducers: {
        startLoading: (state) => {
            state.isLoading = true
        },
        stopLoading: (state) => {
            state.isLoading = false
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload
        },
    },
})

export const { startLoading, stopLoading, setLoading } = loadingSlice.actions

export const selectIsLoading = (state: RootState) => state.loading.isLoading

export default loadingSlice.reducer

'use client'

import { InitUserDataType } from '@/_types/user'
import { setSession } from '@/utils/session'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { RootState } from '../store'

interface AuthState {
    user: InitUserDataType | null
    accessToken: string | null
    refreshToken: string | null
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    error: string | null
}

const initialState: AuthState = {
    user: null,
    accessToken: null,
    refreshToken: null,
    status: 'idle',
    error: null,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<InitUserDataType>) {
            if (action.payload?.user) {
                state.user = action.payload
                state.status = 'succeeded'
            }
        },

        clearAuth(state) {
            state.user = null
            state.status = 'idle'
            state.accessToken = null
            state.refreshToken = null
        },
        login(
            state,
            action: PayloadAction<{
                accessToken: string
                refreshToken: string
                userInit: InitUserDataType
            }>
        ) {
            state.status = 'succeeded'
            state.user = action?.payload?.userInit
            state.accessToken = action?.payload?.accessToken
            state.refreshToken = action?.payload?.refreshToken
            state.error = null

            setSession({
                accessToken: action?.payload?.accessToken,
                refreshToken: action?.payload?.refreshToken,
            })
        },
    },
})

export const { setUser, clearAuth, login } = authSlice.actions

export const selectAuth = (state: RootState) => state.auth

export default authSlice.reducer

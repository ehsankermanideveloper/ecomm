'use client'

import { InitUserDataType } from '@/_types/user'
import { logoutUser } from '@/queries/auth/logout'
import { refreshTokenApi } from '@/queries/auth/refreshToken'
import {
    addCartIdToCookies,
    clearCartIdFromCookies,
    getCartId,
} from '@/queries/cart/cartId'
import { mergeCartAPI } from '@/queries/cart/useCart'
import { getUserDataInit } from '@/queries/user/getUserData'
import { clearSession, getSession, setSession } from '@/utils/session'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { getCartData } from '../cart/cartSlice'
import { RootState } from '../store'
import { toast } from 'react-toastify'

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

export const login = createAsyncThunk(
    'auth/login',
    async (
        {
            accessToken,
            refreshToken,
            userInit,
        }: {
            accessToken: string
            refreshToken: string
            userInit: InitUserDataType
        },
        { dispatch }
    ) => {
        await setSession({ accessToken, refreshToken })
        if (userInit) {
            try {
                const cart = await mergeCartAPI({ accessToken })

                if (cart?.result?.id) {
                    await addCartIdToCookies({ cartId: cart.result.id })
                } else {
                    await getCartId()
                }

                await dispatch(getCartData())
            } catch (error) {
                toast.error('Cart initialization failed:')
            }
        }

        return { accessToken, refreshToken, userInit }
    }
)

export const getUser = createAsyncThunk(
    'auth/getUser',
    async (_, { dispatch }) => {
        const response = await getUserDataInit()
        if (response && response?.success && response?.result) {
            dispatch(setUser(response?.result))
        }
        return true
    }
)

export const logout = createAsyncThunk(
    'auth/logout',
    async (_, { dispatch }) => {
        const { refreshToken } = await getSession()
        if (!refreshToken) return
        await logoutUser({ refreshToken })
        await clearSession()
        dispatch(clearAuth())
        if (refreshToken) await clearCartIdFromCookies()
        await dispatch(getCartData()).unwrap()
    }
)

export const refreshToken = createAsyncThunk(
    'auth/refreshToken',
    async (_, { dispatch }) => {
        const { refreshToken } = await getSession()
        if (!refreshToken) {
            dispatch(logout())
            throw new Error('No refresh token available')
        }

        const response = await refreshTokenApi({ token: refreshToken })
        if (response?.result.accessToken) {
            const token = response?.result
            setSession(token)
            return token.accessToken
        } else {
            throw new Error('Failed to refresh token')
        }
    }
)

export const setToken = createAsyncThunk('', async (_, { dispatch }) => {
    const token = await getSession()
    return token
})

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
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.status = 'loading'
                state.error = null
            })

            .addCase(
                login.fulfilled,
                (
                    state,
                    action: PayloadAction<{
                        accessToken: string
                        refreshToken: string
                        userInit: InitUserDataType
                    }>
                ) => {
                    state.status = 'succeeded'
                    state.user = action?.payload?.userInit
                    state.accessToken = action?.payload?.accessToken
                    state.refreshToken = action?.payload?.refreshToken
                    state.error = null
                }
            )
            .addCase(login.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message || 'Failed to login'
            })
            .addCase(logout.pending, (state) => {
                state.status = 'loading'
                state.error = null
            })
            .addCase(logout.fulfilled, (state) => {
                state.status = 'idle'
                state.user = null
                state.accessToken = null
                state.refreshToken = null
                state.error = null
            })
            .addCase(logout.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message || 'Failed to logout'
            })
            .addCase(refreshToken.pending, (state) => {
                state.status = 'succeeded'
                state.error = null
            })
            .addCase(
                refreshToken.fulfilled,
                (state, action: PayloadAction<string>) => {
                    state.accessToken = action.payload
                    state.error = null
                }
            )
            .addCase(refreshToken.rejected, (state, action) => {
                state.status = 'failed'
                state.user = null
                state.accessToken = null
                state.refreshToken = null
                state.error = action.error.message || 'Failed to refresh token'
            })
            .addCase(
                setToken.fulfilled,
                (
                    state,
                    action: PayloadAction<{
                        accessToken?: string
                        refreshToken?: string
                    }>
                ) => {
                    if (action.payload.accessToken) {
                        state.accessToken = action.payload.accessToken
                    }
                    if (action.payload.refreshToken) {
                        state.refreshToken = action.payload.refreshToken
                    }
                }
            )
    },
})

export const { setUser, clearAuth } = authSlice.actions

export const selectAuth = (state: RootState) => state.auth

export default authSlice.reducer

// store/authSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'

import { refreshTokenApi } from '@/queries/auth/refreshToken'
import { getUserDataInit } from '@/queries/user/getuserData'
import { clearSession, getSession, setSession } from '@/utils/session'
import { RootState } from '../store'
import { logoutUser } from '@/queries/auth/logout'

interface AuthState {
    user: any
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
        }: { accessToken: string; refreshToken: string },
        { dispatch }
    ) => {
        const response = await getUserDataInit({ accessToken })
        if (response.success && response?.result)
            dispatch(setUser(response?.result))
        setSession(accessToken, refreshToken)
        return { accessToken, refreshToken }
    }
)
export const getUser = createAsyncThunk(
    'auth/getUser',
    async (_, { dispatch }) => {
        const token = getSession()
        const response = await getUserDataInit({
            accessToken: token.accessToken,
        })
        if (response.success && response?.result)
            dispatch(setUser(response?.result))

        return true
    }
)

export const logout = createAsyncThunk(
    'auth/logout',
    async (_, { dispatch }) => {
        const token = getSession()
        const response = await logoutUser({ refreshToken: token.refreshToken })
        clearSession()
        dispatch(clearAuth())
    }
)

export const refreshToken = createAsyncThunk(
    'auth/refreshToken',
    async (_, { dispatch }) => {
        const { refreshToken } = getSession()
        if (!refreshToken) {
            dispatch(logout())
            throw new Error('No refresh token available')
        }
        const response = await refreshTokenApi({ token: refreshToken })
        const { accessToken } = response.data
        setSession(accessToken, refreshToken)
        return accessToken
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<any>) {
            state.user = action.payload
        },
        clearAuth(state) {
            state.user = null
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
                    }>
                ) => {
                    state.status = 'succeeded'
                    state.accessToken = action.payload.accessToken
                    state.refreshToken = action.payload.refreshToken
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
                state.status = 'succeeded'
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
                state.status = 'loading'
                state.error = null
            })
            .addCase(
                refreshToken.fulfilled,
                (state, action: PayloadAction<string>) => {
                    state.status = 'succeeded'
                    state.accessToken = action.payload
                    state.error = null
                }
            )
            .addCase(refreshToken.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message || 'Failed to refresh token'
            })
    },
})

export const { setUser, clearAuth } = authSlice.actions

export const selectAuth = (state: RootState) => state.auth

export default authSlice.reducer

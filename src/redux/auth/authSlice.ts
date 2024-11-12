import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'
import { refreshTokenApi } from '@/queries/auth/refreshToken'
import { getUserDataInit, InitUserResult } from '@/queries/user/getUserData'
import { clearSession, getSession, setSession } from '@/utils/session'
import { RootState } from '../store'
import { logoutUser } from '@/queries/auth/logout'
import { mergeCartAPI } from '@/queries/cart/useCart'
import {
    addCartIdToCookies,
    clearCartIdFromCookies,
} from '@/queries/cart/cartId'
import { getCartData } from '../cart/cartSlice'

interface AuthState {
    user?: InitUserResult
    accessToken: string | null
    refreshToken: string | null
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    error: string | null
}

const initialState: AuthState = {
    user: undefined,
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
        try {
            await setSession({ accessToken, refreshToken })
            const response = await getUserDataInit()

            if (response.success && response.result) {
                const cart = await mergeCartAPI({ accessToken })
                if (cart?.result?.id) {
                    await addCartIdToCookies({ cartId: cart.result.id })
                    // await dispatch(getCartData()).unwrap()
                }
                dispatch(setUser(response.result))
            }
            return { accessToken, refreshToken }
        } catch (error) {
            throw new Error(
                error instanceof Error ? error.message : 'Login failed'
            )
        }
    }
)

export const getUser = createAsyncThunk(
    'auth/getUser',
    async (_, { dispatch }) => {
        try {
            const token = await getSession()
            if (!token.accessToken) return

            const response = await getUserDataInit()
            if (response?.success && response.result) {
                dispatch(setUser(response.result))
            }
            return true
        } catch (error) {
            throw new Error(
                error instanceof Error
                    ? error.message
                    : 'Failed to get user data'
            )
        }
    }
)

export const logout = createAsyncThunk(
    'auth/logout',
    async (_, { dispatch }) => {
        try {
            const { refreshToken } = await getSession()
            if (refreshToken) await logoutUser({ refreshToken })
            await clearSession()
            dispatch(clearAuth())
            await clearCartIdFromCookies()
            await dispatch(getCartData()).unwrap()
        } catch (error) {
            throw new Error(
                error instanceof Error ? error.message : 'Logout failed'
            )
        }
    }
)

export const refreshToken = createAsyncThunk(
    'auth/refreshToken',
    async (_, { dispatch }) => {
        try {
            const { refreshToken } = await getSession()
            if (!refreshToken) {
                dispatch(logout())
                throw new Error('No refresh token available')
            }

            const response = await refreshTokenApi({ token: refreshToken })
            if (response.result.accessToken) {
                const token = response.result
                await setSession(token)
                return token.accessToken
            } else {
                throw new Error('Failed to refresh token')
            }
        } catch (error) {
            throw new Error(
                error instanceof Error ? error.message : 'Token refresh failed'
            )
        }
    }
)

export const setToken = createAsyncThunk('auth/setToken', async () => {
    const token = await getSession()
    return token
})

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<InitUserResult>) {
            state.user = action.payload
        },
        clearAuth(state) {
            state.user = undefined
            state.accessToken = null
            state.refreshToken = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(
                (action) => action.type.endsWith('/pending'),
                (state) => {
                    state.status = 'loading'
                    state.error = null
                }
            )
            .addMatcher(
                (action) => action.type.endsWith('/fulfilled'),
                (
                    state,
                    action: PayloadAction<{
                        accessToken?: string
                        refreshToken?: string
                    }>
                ) => {
                    state.status = 'succeeded'
                    if (action.payload?.accessToken) {
                        state.accessToken = action.payload.accessToken
                        state.refreshToken = action.payload.refreshToken ?? null
                    }
                }
            )
            .addMatcher(
                (action) => action.type.endsWith('/rejected'),
                (state, action: PayloadAction<{ message?: string }>) => {
                    state.status = 'failed'
                    state.error = action?.payload?.message || 'Operation failed'
                }
            )
    },
})

export const { setUser, clearAuth } = authSlice.actions
export const selectAuth = (state: RootState) => state.auth
export default authSlice.reducer

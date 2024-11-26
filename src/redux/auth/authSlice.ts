import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'
import { refreshTokenApi } from '@/queries/auth/refreshToken'
import { getUserDataInit } from '@/queries/user/getUserData'
import { clearSession, getSession, setSession } from '@/utils/session'
import { RootState } from '../store'
import { logoutUser } from '@/queries/auth/logout'
import { mergeCartAPI } from '@/queries/cart/useCart'
import {
    addCartIdToCookies,
    clearCartIdFromCookies,
} from '@/queries/cart/cartId'
import { getCartData } from '../cart/cartSlice'

type UserType = {
    user: {
        firstName: string
        lastName: string
        birthDate: string
        phone: string
        email: string
        status: number
        avatarUrl: string | null
        roleId: string
    }
    dateTime: string
    isLoggedIn: boolean
    notification: {
        count: number
        list: [
            {
                id: string
                createdAt: string
                title: string
                content: string
                subject: string
                type: string
                status: string
                priority: string
                createdBy: 'SYSTEM'
            },
            {
                id: string
                createdAt: string
                title: string
                content: string
                subject: string
                type: string
                status: string
                priority: string
                createdBy: string
            },
            {
                id: string
                createdAt: string
                title: string
                content: string
                subject: 'new_login'
                type: 'account'
                status: 'UNREAD'
                priority: 'MEDIUM'
                createdBy: 'SYSTEM'
            },
        ]
    }
    order: {
        count: 0
    }
    review: {
        count: 0
    }
    permissions: [
        'ROLE_CREATE',
        'ROLE_READ_SINGLE',
        'ROLE_PERMISSION_DELETE',
        'ROLE_PERMISSION_CREATE',
        'BRAND_ATTACHMENT_ADD',
        'PERMISSION_UPDATE_STATUS',
        'BRAND_READ_SINGLE',
        'BRAND_CREATE',
        'FIELD_UPDATE',
        'CATEGORY_UPDATE',
        'CATEGORY_DELETE',
        'CATEGORY_UPDATE_FEATURED',
        'CATEGORY_READ_SINGLE',
        'FIELD_READ_ALL',
        'FIELD_READ_SINGLE',
        'PRODUCT_READ_SINGLE',
        'PRODUCT_READ_FILTERED',
        'PRODUCT_CREATE',
        'BRAND_ATTACHMENT_ADD',
        'CATEGORY_UPDATE',
        'FIELD_UPDATE',
        'PRODUCT_READ_FILTERED',
        'ROLE_READ_SINGLE',
        'BRAND_CREATE',
        'CATEGORY_UPDATE',
        'ROLE_CREATE',
        'ROLE_PERMISSION_CREATE',
        'PERMISSION_READ_ALL',
        'REVIEW_READ_ALL',
        'BRAND_READ_ALL',
        'CATEGORY_READ_ALL',
        'BRAND_READ_SINGLE',
        'CATEGORY_DELETE',
        'PRODUCT_INSTANCE_UPDATE',
        'ROLE_READ_SINGLE',
        'ROLE_READ_ALL',
        'PERMISSION_UPDATE_STATUS',
        'PRODUCT_READ_ALL',
        'PRODUCT_READ_SINGLE',
        'PRODUCT_READ_FILTERED',
        'PRODUCT_CREATE',
        'PRODUCT_UPDATE',
        'PRODUCT_DELETE',
        'PRODUCT_GALLERY_REMOVE',
        'PRODUCT_GALLERY_ADD',
        'IN_APP_NOTIFICATION_READ_ALL',
        'ROLE_READ_ALL',
        'ROLE_READ_SINGLE',
        'ROLE_CREATE',
        'IN_APP_NOTIFICATION_READ_ALL',
        'ROLE_READ_SINGLE',
        'IN_APP_NOTIFICATION_READ_ALL',
        'IN_APP_NOTIFICATION_READ_ALL',
    ]
}

interface AuthState {
    user: UserType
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
        await setSession({ accessToken, refreshToken })
        const response = await getUserDataInit()
        if (response.success && response?.result) {
            const cart = await mergeCartAPI({ accessToken })
            if (cart?.result?.id) {
                await addCartIdToCookies({ cartId: cart?.result?.id })
                // await dispatch(getCartData()).unwrap()
            }
            dispatch(setUser(response?.result))
        }
        return { accessToken, refreshToken }
    }
)

export const getUser = createAsyncThunk(
    'auth/getUser',
    async (_, { dispatch }) => {
        const token = await getSession()
        if (!token.accessToken) return
        const response = await getUserDataInit()

        if (response.success && response?.result) {
            dispatch(setUser(response?.result))
            // dispatch(setToken())
        }
        return true
    }
)

export const logout = createAsyncThunk(
    'auth/logout',
    async (_, { dispatch }) => {
        const { refreshToken } = await getSession()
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
        if (response.result.accessToken) {
            const token = response.result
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
            .addCase(
                setToken.fulfilled,
                (
                    state,
                    action: PayloadAction<{
                        accessToken: string
                        refreshToken: string
                    }>
                ) => {
                    state.accessToken = action.payload.accessToken
                    state.refreshToken = action.payload.refreshToken
                }
            )
    },
})

export const { setUser, clearAuth } = authSlice.actions

export const selectAuth = (state: RootState) => state.auth

export default authSlice.reducer

'use client'

import {
    AuthParamsType,
    clearAuthParams,
    ParamsEnum,
    selectAuthParams,
    setAuthParams,
} from '@/redux/auth/authParamsSlice'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { useCallback, useEffect } from 'react'

export { ParamsEnum }
export type ParamsType = AuthParamsType

const SIGNUP_PASSWORD_STORAGE_KEY = 'signup-password'

let isPasswordHydrated = false

const useParams = () => {
    const dispatch = useAppDispatch()
    const authParams = useAppSelector(selectAuthParams)

    useEffect(() => {
        if (isPasswordHydrated || typeof window === 'undefined') return

        isPasswordHydrated = true

        const storedPassword = sessionStorage.getItem(SIGNUP_PASSWORD_STORAGE_KEY)
        if (storedPassword) {
            dispatch(setAuthParams({ password: storedPassword }))
        }
    }, [dispatch])

    const setParamsFn = useCallback(
        (params: Partial<ParamsType>) => {
            if (typeof window !== 'undefined' && 'password' in params) {
                const password = params.password
                if (password) {
                    sessionStorage.setItem(SIGNUP_PASSWORD_STORAGE_KEY, password)
                } else {
                    sessionStorage.removeItem(SIGNUP_PASSWORD_STORAGE_KEY)
                }
            }

            dispatch(setAuthParams(params))
        },
        [dispatch],
    )

    const param = useCallback(
        (key: ParamsEnum) => authParams[key] ?? null,
        [authParams],
    )

    const clearParams = useCallback(() => {
        if (typeof window !== 'undefined') {
            sessionStorage.removeItem(SIGNUP_PASSWORD_STORAGE_KEY)
        }

        dispatch(clearAuthParams())
    }, [dispatch])

    return {
        param,
        setParamsFn,
        clearParams,
    }
}

export default useParams

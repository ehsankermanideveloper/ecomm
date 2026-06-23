'use client'

import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from 'react'

type SignupPasswordContextValue = {
    password?: string
    setPassword: (password: string) => void
    clearPassword: () => void
}

const SIGNUP_PASSWORD_STORAGE_KEY = 'signup-password'

const SignupPasswordContext =
    createContext<SignupPasswordContextValue | null>(null)

export const SignupPasswordProvider = ({
    children,
}: {
    children: ReactNode
}) => {
    const [password, setPasswordState] = useState<string | undefined>(() => {
        if (typeof window === 'undefined') return undefined

        return sessionStorage.getItem(SIGNUP_PASSWORD_STORAGE_KEY) ?? undefined
    })

    const setPassword = useCallback((nextPassword: string) => {
        setPasswordState(nextPassword)

        if (typeof window !== 'undefined') {
            sessionStorage.setItem(SIGNUP_PASSWORD_STORAGE_KEY, nextPassword)
        }
    }, [])

    const clearPassword = useCallback(() => {
        setPasswordState(undefined)

        if (typeof window !== 'undefined') {
            sessionStorage.removeItem(SIGNUP_PASSWORD_STORAGE_KEY)
        }
    }, [])

    const value = useMemo(
        () => ({
            password,
            setPassword,
            clearPassword,
        }),
        [clearPassword, password, setPassword]
    )

    return (
        <SignupPasswordContext.Provider value={value}>
            {children}
        </SignupPasswordContext.Provider>
    )
}

export const useSignupPassword = () => {
    const context = useContext(SignupPasswordContext)

    if (!context) {
        throw new Error(
            'useSignupPassword must be used within SignupPasswordProvider'
        )
    }

    return context
}

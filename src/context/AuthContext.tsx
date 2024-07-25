// context/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { setSession, getSession, clearSession } from '../utils/session'
import { refreshTokenApi } from '@/queries/auth/refreshToken'

interface AuthContextType {
    user: any
    login: ({
        accessToken,
        refreshToken,
    }: {
        accessToken: string
        refreshToken: string
    }) => Promise<void>
    logout: () => void
    refreshToken: () => Promise<string | null>
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [user, setUser] = useState<any>(null)
    const router = useRouter()

    useEffect(() => {
        const loadUserFromSession = async () => {
            const { accessToken } = getSession()
            if (accessToken) {
                try {
                    const response = await axios.get('/api/auth/me', {
                        headers: { Authorization: `Bearer ${accessToken}` },
                    })
                    setUser(response.data)
                } catch (error) {
                    console.error(error)
                }
            }
        }

        loadUserFromSession()
    }, [])

    const login = async ({
        accessToken,
        refreshToken,
    }: {
        accessToken: string
        refreshToken: string
    }) => {
        setSession(accessToken, refreshToken)
        router.push('/')
    }

    const logout = () => {
        clearSession()
        router.push('/login')
    }

    const refreshToken = async (): Promise<string | null> => {
        try {
            const { refreshToken } = getSession()
            if (!refreshToken) throw new Error('No refresh token available')
            const response = await refreshTokenApi({
                token: refreshToken,
            })
            const { accessToken } = response.data
            setSession(accessToken, refreshToken)
            return accessToken
        } catch (error) {
            console.error(error)
            logout()
            return null
        }
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, refreshToken }}>
            {children}
        </AuthContext.Provider>
    )
}

// export const useAuth = () => {
//     const context = useContext(AuthContext)
//     if (context === undefined) {
//         throw new Error('useAuth must be used within an AuthProvider')
//     }
//     return context
// }

// hooks/useAuth.ts
import { refreshToken } from '@/redux/auth/authSlice'
import { RootState, useAppDispatch } from '@/redux/store'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'

export const useAuth = () => {
    const dispatch = useAppDispatch()
    const { accessToken, refreshToken } = useSelector(
        (state: RootState) => state.auth
    )

    return { accessToken, refreshToken }
}

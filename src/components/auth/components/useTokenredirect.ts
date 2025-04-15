import { useEffect } from 'react'
import { FormType } from '../AuthModal'
import useParams from '../hooks/useParams'

function getTokenExpiration(token: string): number | null {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        return payload.exp * 1000
    } catch (error) {
        console.error('Invalid token', error)
        return null
    }
}

export function useTokenRedirect(token: string | null) {
    const { setParamsFn } = useParams()

    useEffect(() => {
        if (!token) {
            setParamsFn({ formType: FormType.getUserName })
            return
        }

        const expTime = getTokenExpiration(token)
        if (!expTime) {
            setParamsFn({ formType: FormType.getUserName })
        }

        const currentTime = Date.now()
        if (expTime && currentTime >= expTime) {
            setParamsFn({ formType: FormType.getUserName })
            return
        }

        const timeLeft = (expTime ?? 0) - currentTime

        const timer = setTimeout(() => {
            setParamsFn({ formType: FormType.getUserName })
        }, timeLeft)

        return () => clearTimeout(timer)
    }, [token])
}

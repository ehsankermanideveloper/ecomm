'use client'
import { Children } from '@/_types'
import { redirect } from '@/navigation'
import { getSession } from '@/utils/session'
import { useEffect, useState } from 'react'

export default function Authorization({ children }: Children) {
    const [isAuth, setIsAuth] = useState(false)

    useEffect(() => {
        getSession().then((res) => {
            if (res.accessToken) {
                setIsAuth(true)
            } else {
                redirect('/auth')
            }
        })
    }, [isAuth])

    return isAuth && children
}

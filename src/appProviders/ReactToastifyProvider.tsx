import useLocale from '@/hooks/useLocale'
import useResponsive from '@/lib/useResponsive'
import React from 'react'
import { ToastContainer } from 'react-toastify'

export default function ReactToastifyProvider() {
    const { locale } = useLocale()
    const { isDesktop } = useResponsive()
    return (
        <ToastContainer
            position={locale?.direction === 'rtl' ? 'top-right' : 'top-left'}
            autoClose={5000}
            hideProgressBar={false}
            closeOnClick={true}
            pauseOnHover={true}
            draggable={true}
        />
    )
}

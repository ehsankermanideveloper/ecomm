'use client'

import { useMediaQuery } from 'usehooks-ts'
import { useEffect, useState } from 'react'

export default function useResponsive() {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const isDesktop = useMediaQuery('(min-width: 1024px)')
    const isTablet = useMediaQuery('(min-width: 540px) and (max-width: 1023px)')
    const isMobile = useMediaQuery('(max-width: 539px)')

    return {
        mounted,
        isDesktop: mounted ? isDesktop : false,
        isTablet: mounted ? isTablet : false,
        isMobile: mounted ? isMobile : false,
    }
}

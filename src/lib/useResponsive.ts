'use client'
import { useMediaQuery } from 'usehooks-ts'

export default function useResponsive() {
    const isDesktop = useMediaQuery('(min-width: 1024px)')
    const isTablet = useMediaQuery('(min-width: 540px) and (max-width: 1023px)')
    const isMobile = useMediaQuery('(max-width: 539px)')

    return { isDesktop, isTablet, isMobile }
}

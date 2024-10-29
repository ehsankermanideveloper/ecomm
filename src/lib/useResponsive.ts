import { useMediaQuery } from 'usehooks-ts'

export default function useResponsive() {
    const isDesktop = useMediaQuery('(min-width: 1024px)')

    return { isDesktop }
}

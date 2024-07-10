import { useSearchParams, usePathname } from 'next/navigation'

export default function useUrl() {
    const pathname = usePathname()
    const search = useSearchParams()
    if (pathname) console.log(pathname)

    return search ? `${pathname}?${search}` : pathname
}

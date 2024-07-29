import { useSearchParams, usePathname } from 'next/navigation'

export default function useUrl() {
    const pathname = usePathname()
    const search = useSearchParams()

    return search ? `${pathname}?${search}` : pathname
}

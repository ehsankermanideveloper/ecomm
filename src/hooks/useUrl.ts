import { useSearchParams, usePathname } from 'next/navigation'

export default function useUrl() {
    const pathname = usePathname()
    const search = useSearchParams()

    const params = new URLSearchParams(search?.toString())
    params.delete('productInstanceId')

    return search ? `${pathname}?${params}` : pathname
}

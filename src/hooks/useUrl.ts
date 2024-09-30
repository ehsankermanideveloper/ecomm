import { useSearchParams, usePathname } from 'next/navigation'

export default function useUrl(query?: boolean) {
    const pathname = usePathname()
    const search = useSearchParams()

    const params = new URLSearchParams(search?.toString())
    params.delete('productInstanceId')

    return query ? `${pathname}?${params}` : pathname
}

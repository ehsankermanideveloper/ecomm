'use client'


import { usePathname, useRouter,useSearchParams } from 'next/navigation'
import { useCallback, useMemo } from 'react'

interface SetParamProps {
    name: string
    value: string | boolean
}

export default function useQueryParams() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const param = useMemo(
        () => (key: string) => searchParams.get(key),
        [searchParams]
    )

    const clear = useCallback(
        (name: string) => {
            const params = new URLSearchParams(searchParams.toString())
            params.delete(name)
         
            router.replace(`${pathname}?${params.toString()}`)
        },
        [router, pathname, searchParams]
    )

    const setParam = useCallback(
        (props: SetParamProps[]) => {
            const params = new URLSearchParams(searchParams.toString())
            props.forEach(({ name, value }) => {
                params.set(name, value as string)
            })
          
            router.replace(`${pathname}?${params.toString()}`)
        },
        [router, pathname, searchParams]
    )

    return { param, setParam, clear }
}

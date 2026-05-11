'use client'

import { ReactNode } from 'react'
import { useInView } from 'react-intersection-observer'

type LazyRenderProps = {
    children: ReactNode
    fallback?: ReactNode
    triggerOnce?: boolean
    rootMargin?: string
}

export default function LazyRender({
    children,
    fallback = null,
    triggerOnce = true,
    rootMargin = '300px',
}: LazyRenderProps) {
    const { ref, inView } = useInView({
        triggerOnce,
        rootMargin,
    })

    return <div ref={ref}>{inView ? children : fallback}</div>
}
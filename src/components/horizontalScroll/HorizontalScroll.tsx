import { cn } from '@/lib/utils'
import { ReactElement, useEffect, useRef } from 'react'

type HorizontalScrollProps = {
    children: ReactElement
    className?: string
}
export default function HorizontalScroll({
    children,
    className,
}: HorizontalScrollProps) {
    const ref = useRef<HTMLDivElement>(null)
   

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const onWheel = (e: WheelEvent) => {
            e.preventDefault()
            el.scrollLeft -= e.deltaY
        }

        el.addEventListener('wheel', onWheel, { passive: false })

        return () => {
            el.removeEventListener('wheel', onWheel)
        }
    }, [])

    return (
        <div
            ref={ref}
            className={cn('h-fit w-full overflow-x-auto', className)}
        >
            {children}
        </div>
    )
}

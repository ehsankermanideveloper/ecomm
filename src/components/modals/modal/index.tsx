'use client'
import useHashUrl from '@/hooks/useHashUrl'
import { withRouteLoadingSuppressed } from '@/lib/routeTransitionLoadingGuard'
import useLargeScreen from '@/hooks/useLargeScreen'
import useUrl from '@/hooks/useUrl'
import { cn } from '@/lib/utils'
import { Add, ArrowLeft } from 'iconsax-react'
import { ReactNode, useRef } from 'react'
import { useOnClickOutside } from 'usehooks-ts'

type Props = {
    modalName: string
    className?: string
    closeBack?: boolean
    component: ReactNode
}

export default function Modal({
    modalName,
    component,
    className,
    closeBack,
}: Props) {
    const ref = useRef(null)
    const largeScreen = useLargeScreen()

    const hashUrl = useHashUrl()
    const url = useUrl()

    const handleClose = () => {
        if (typeof window !== 'undefined') {
            withRouteLoadingSuppressed(() => {
                window.history.pushState(null, '', url)
            })
        }
    }

    useOnClickOutside(ref, handleClose)

    return (
        hashUrl === `#${modalName}` && (
            <div className="animate__animated animate__slideInUP fixed inset-0 z-[100] flex items-end bg-black/40 lg:items-center lg:justify-center">
                <div
                    ref={ref}
                    className={cn(
                        'animate__animated animate__slideInUp relative min-h-40 w-full overflow-hidden rounded-2xl bg-white delay-0 lg:max-h-[85vh] lg:max-w-sm',
                        className
                    )}
                >
                    <button
                        className={cn(
                            `absolute z-10 ${
                                closeBack
                                    ? !largeScreen
                                        ? 'start-4 top-2 flex aspect-square w-12 items-center justify-center rounded-full bg-white shadow-xs-dark'
                                        : 'end-4 top-3.5 ms-auto rotate-45 text-2xl'
                                    : 'end-4 top-3.5 ms-auto rotate-45 text-2xl'
                            }`
                        )}
                        onClick={handleClose}
                    >
                        {closeBack ? (
                            !largeScreen ? (
                                <ArrowLeft size="1.25rem" />
                            ) : (
                                <Add size="1.25rem" variant="Outline" />
                            )
                        ) : (
                            <Add size="1.25rem" variant="Outline" />
                        )}
                    </button>

                    {component}
                </div>
            </div>
        )
    )
}

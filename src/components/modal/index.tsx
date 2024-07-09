'use client'
import { Children } from '@/_types'
import useHashUrl from '@/hooks/useHashUrl'
import useUrl from '@/hooks/useUrl'
import { cn } from '@/lib/utils'
import { Add } from 'iconsax-react'
import { ReactNode, useRef } from 'react'
import { useOnClickOutside } from 'usehooks-ts'

type Props = {
    modalName: string
    className?: string
    component: ReactNode
}

export default function Modal({ modalName, component, className }: Props) {
    const ref = useRef(null)

    const hashUrl = useHashUrl()
    const url = useUrl()

    const handleClose = () => {
        if (typeof window !== undefined) window.history.pushState(null, '', url)
    }

    useOnClickOutside(ref, handleClose)

    return (
        hashUrl === `#${modalName}` && (
            <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40">
                <div
                    ref={ref}
                    className={cn(
                        'relative min-h-40 w-full max-w-sm overflow-hidden rounded-2xl bg-white',
                        className
                    )}
                >
                    <button
                        className="absolute end-4 top-3.5 z-10 ms-auto rotate-45 text-2xl"
                        onClick={handleClose}
                    >
                        <Add size={20} variant="Outline" />
                    </button>

                    {component}
                </div>
            </div>
        )
    )
}

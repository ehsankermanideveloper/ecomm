'use client'

import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import {
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { ArrowRight } from 'iconsax-react'
import { cn } from '@/lib/utils'
import useResponsive from '@/lib/useResponsive'
import useDir from '@/hooks/useDir'


const isRadixSelectTarget = (target: EventTarget | null) => {
    if (!(target instanceof HTMLElement)) return false
    return Boolean(
        target.closest('[data-radix-select-content]') ||
            target.closest('[role="listbox"]')
    )
}

const preventSelectOutsideDismiss = (event: {
    target: EventTarget | null
    preventDefault: () => void
}) => {
    if (isRadixSelectTarget(event.target)) {
        event.preventDefault()
    }
}

interface ResponsiveModalProps {
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    trigger?: React.ReactNode
    modalName?: React.ReactNode
    className?: string
    contentClassName?: string
    children:
        | React.ReactNode
        | ((props: { handleClose: () => void }) => React.ReactNode)
    /** Width for desktop modal (default: 406px) */
    desktopWidth?: string
    /** Height for desktop modal (default: max-h-[90vh]) */
    desktopHeight?: string
    /** On mobile, let modal body own scrolling (single-scroll layout) */
    mobileBodyScroll?: boolean
}

export function ResponsiveModal({
    open: openProp,
    onClose,
    onOpenChange,
    trigger,
    modalName,
    className,
    contentClassName,
    children,
    desktopWidth = 'max-w-[406px]',
    desktopHeight = 'max-h-[90vh]',
    mobileBodyScroll = false,
}: ResponsiveModalProps) {
    const { isDesktop } = useResponsive()
    const dir = useDir()
    const [open, setOpen] = React.useState(openProp ?? false)

    // Sync open state with openProp
    React.useEffect(() => {
        if (openProp !== undefined) {
            setOpen(openProp)
        }
    }, [openProp])

    // Notify parent of state changes
    const handleOpenChange = (isOpen: boolean) => {
        setOpen(isOpen)
        onOpenChange?.(isOpen)
        if (!isOpen) {
            onClose?.()
        }
    }

    // Handle close action (used by children components)
    const handleClose = () => {
        handleOpenChange(false)
    }

    // Render children with handleClose callback
    const renderContent = () => {
        if (typeof children === 'function') {
            return (
                children as (props: {
                    handleClose: () => void
                }) => React.ReactNode
            )({ handleClose })
        }
        return children
    }

    if (isDesktop) {
        return (
            <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
                {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
                <DialogPrimitive.Portal>
                    <DialogPrimitive.Overlay className="fixed inset-0 z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                    <DialogContent
                        dir={dir}
                        onPointerDownOutside={preventSelectOutsideDismiss}
                        onInteractOutside={preventSelectOutsideDismiss}
                        className={cn(
                            'fixed left-[50%] top-[50%] z-50 grid w-full translate-x-[-50%] translate-y-[-50%] gap-4 overflow-y-auto rounded-2xl border bg-white p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
                            desktopWidth,
                            desktopHeight,
                            className
                        )}
                        aria-describedby={undefined}
                    >
                        {modalName && (
                            <DialogHeader dir={dir}>
                                <DialogTitle
                                    className="w-full text-start text-2xl font-bold text-black"
                                    dir={dir}
                                >
                                    {modalName}
                                </DialogTitle>
                            </DialogHeader>
                        )}

                        <div className={contentClassName}>
                            {renderContent()}
                        </div>
                    </DialogContent>
                </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
        )
    }

    return (
        <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
            {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
            <DialogPrimitive.Portal>
                {/* Overlay */}
                <DialogPrimitive.Overlay
                    className="fixed inset-0 z-50 bg-black/40"
                    dir={dir}
                />
                <DialogContent
                    dir={dir}
                    onPointerDownOutside={preventSelectOutsideDismiss}
                    onInteractOutside={preventSelectOutsideDismiss}
                    className={cn(
                        'fixed inset-0 z-50 flex flex-col rounded-none bg-white p-0',
                        mobileBodyScroll ? 'overflow-hidden' : 'overflow-y-auto',

                        'translate-x-0 translate-y-0',
                        'scale-100',

                        'transition-transform duration-300 ease-out',
                        'data-[state=open]:translate-y-0',
                        'data-[state=closed]:translate-y-full',
                        'data-[state=open]:scale-100',
                        'data-[state=closed]:scale-100',

                        'transform transition-transform duration-300 ease-out',
                        dir === 'ltr' ? '-translate-x-full' : 'translate-x-full',
                        'data-[state=open]:translate-x-0',
                        'h-dvh max-h-dvh',

                        className
                    )}
                    showCloseButton={false}
                    aria-describedby={undefined}
                >
                    <div
                        className="relative flex min-h-[3rem] w-full items-center px-4 py-2 text-grayscale-950"
                        dir={dir}
                    >
                        <button
                            type="button"
                            onClick={() => handleOpenChange(false)}
                            className="relative z-10 flex items-center justify-center"
                        >
                            <ArrowRight
                                className={cn(
                                    'h-6 w-6',
                                    dir === 'ltr' ? 'rotate-180' : 'rotate-0'
                                )}
                                variant="Outline"
                            />
                        </button>
                        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-nowrap text-center text-base font-bold text-grayscale-950">
                            {modalName}
                        </span>
                    </div>

                    <div
                        className={cn(
                            'w-full flex-1 px-6 py-6',
                            mobileBodyScroll
                                ? 'min-h-0 overflow-hidden'
                                : 'overflow-y-auto',
                            contentClassName
                        )}
                    >
                        {renderContent()}
                    </div>
                </DialogContent>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    )
}

export default ResponsiveModal

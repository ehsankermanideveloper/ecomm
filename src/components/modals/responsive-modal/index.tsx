'use client'

import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import {
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerHeader,
} from '@/components/ui/drawer'
import { ArrowRight } from 'iconsax-react'
import { cn } from '@/lib/utils'
import useResponsive from '@/lib/useResponsive'
import useDir from '@/hooks/useDir'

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

    if (isDesktop)
        return (
            <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
                {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
                <DialogPrimitive.Portal>
                    <DialogPrimitive.Overlay className="fixed inset-0 z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                    <DialogContent
                        dir={dir}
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

    return (
        <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
            {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
            <DialogPrimitive.Portal>
                <DialogContent className="rounded-10 h-full max-w-[460px] overflow-y-auto border border-grayscale-200 bg-base-white p-6 lg:h-fit">
                    {renderContent()}
                </DialogContent>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    )

    return (
        <Drawer
            open={open}
            onOpenChange={handleOpenChange}
            direction={dir === 'ltr' ? 'left' : 'right'}
            dismissible={false}
        >
            {trigger && <DrawerTrigger asChild>{trigger}</DrawerTrigger>}
            <DrawerContent
                handleClassName="hidden"
                className={cn(
                    'fixed inset-x-0 bottom-0 z-50 flex h-full flex-col overflow-y-auto rounded-none bg-white',
                    className
                )}
                dir={dir}
            >
                {/* Mobile Header: ArrowRight + Title */}
                <DrawerHeader className="relative flex min-h-[3rem] w-full items-center px-4 py-2 text-grayscale-950">
                    <button
                        type="button"
                        onClick={() => handleOpenChange(false)}
                        className="relative z-10 flex items-center justify-center"
                    >
                        <ArrowRight
                            className="h-6 w-6 ltr:rotate-180 rtl:rotate-0"
                            variant="Outline"
                        />
                    </button>
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-nowrap text-center text-base font-bold text-grayscale-950">
                        {modalName}
                    </span>
                </DrawerHeader>

                {/* Content */}
                <div
                    className={cn(
                        'w-full flex-1 overflow-y-auto px-6 py-6',
                        contentClassName
                    )}
                >
                    {renderContent()}
                </div>
            </DrawerContent>
        </Drawer>
    )
}

export default ResponsiveModal

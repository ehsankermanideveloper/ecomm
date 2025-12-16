'use client'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/components/ui/drawer'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import * as React from 'react'

import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { ArrowLeft } from 'iconsax-react'

type Props = {
    open?: boolean
    onClose?: () => void
    trigger: React.ReactNode
    modalName?: React.ReactNode
    className?: string
    closeBack?: boolean
    component:
        | React.ReactNode
        | (({ handleClose }: { handleClose: () => void }) => React.ReactNode)
    componentProps?: any
    closeTime?: number
    isDialog?: boolean
    direction?: 'top' | 'bottom' | 'left' | 'right' | ''
}

export default function Modal2({
    open: openComponent,
    onClose,
    component,
    className,
    modalName,
    trigger,
    componentProps,
    closeTime,
    isDialog,
    direction,
}: Props) {
    const { isDesktop } = useResponsive()
    const dir = useDir()
    const [open, setOpen] = React.useState<boolean>(false)

    const handleClose = () => {
        setOpen(false)
        if (onClose) onClose()
    }

    React.useEffect(() => {
        setOpen(openComponent ?? false)
    }, [openComponent])

    const ComponentWithClose =
        typeof component === 'function' ? component : () => component

    const handleDialog = (e: boolean) => {
        setOpen(e)

        if (!e) {
            handleClose()
            // if (pathname.includes('product')) {
            //     router.push((pathname + window.location.search) as any)
            // }
        }
    }

    React.useEffect(() => {
        if (typeof closeTime === 'number' && open) {
            const timeoutId = setTimeout(() => {
                setOpen(false)
            }, closeTime)

            return () => clearTimeout(timeoutId)
        }
    }, [closeTime, open])

    const isLeft = direction === 'left'
    const isBottom = direction === 'bottom'

    return isDesktop || isDialog || !!direction ? (
        <Dialog open={open} onOpenChange={handleDialog}>
            <DialogTrigger asChild dir={dir}>
                {trigger}
            </DialogTrigger>
            <DialogContent
                aria-describedby="show modal"
                dir={dir}
                className={cn(
                    'flex max-h-[90vh] w-full max-w-[70vw] flex-col justify-start overflow-y-auto !rounded-2xl bg-white p-6',
                    {
                        'bottom-0 left-0 top-0 max-h-screen w-[406px] max-w-none translate-x-0 translate-y-0 !rounded-none bg-base-white':
                            isLeft,
                        'bottom-0 left-0 right-0 top-auto flex h-max max-h-screen max-w-none translate-x-0 translate-y-0 flex-col justify-start !rounded-b-none bg-white':
                            isBottom,
                    },
                    className
                )}
            >
                {modalName && (
                    <DialogHeader dir={dir}>
                        {modalName ? (
                            <DialogTitle
                                className="w-full text-start text-2xl font-bold text-black"
                                dir={dir}
                            >
                                {modalName}
                            </DialogTitle>
                        ) : (
                            <VisuallyHidden>
                                <DialogTitle>Dialog</DialogTitle>
                            </VisuallyHidden>
                        )}
                    </DialogHeader>
                )}

                <ComponentWithClose
                    handleClose={handleClose}
                    {...componentProps}
                />
            </DialogContent>
        </Dialog>
    ) : (
        <Drawer open={open} onOpenChange={handleDialog} modal={false}>
            <DrawerTrigger asChild dir={dir}>
                {trigger}
            </DrawerTrigger>
            <DrawerContent
                className={cn(
                    'max-w-screen start-0 flex max-h-screen w-full justify-start rounded-t-3xl bg-white p-4',
                    className
                )}
                dir={dir}
            >
                {modalName && (
                    <DrawerHeader
                        className="flex flex-row justify-between text-start"
                        dir={dir}
                    >
                        <Button
                            variant="ghost"
                            onClick={handleClose}
                            className="hidden rtl:rotate-180"
                        >
                            <ArrowLeft />
                        </Button>
                        <DrawerTitle
                            className="text-2xl font-bold text-black"
                            dir={dir}
                        >
                            {modalName}
                        </DrawerTitle>
                        <div />
                    </DrawerHeader>
                )}

                <ComponentWithClose
                    handleClose={handleClose}
                    {...componentProps}
                />
            </DrawerContent>
        </Drawer>
    )
}

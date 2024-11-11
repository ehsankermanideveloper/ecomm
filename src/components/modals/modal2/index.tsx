'use client'
import * as React from 'react'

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

import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { ArrowLeft } from 'iconsax-react'
import { usePathname, useRouter } from '@/navigation'

type Props = {
    open?: boolean
    onClose?: () => void
    trigger: React.ReactNode
    modalName: React.ReactNode
    className?: string
    closeBack?: boolean
    component:
        | React.ReactNode
        | (({ handleClose }: { handleClose: () => void }) => React.ReactNode)
    componentProps?: any
}

export default function Modal2({
    open: openComponent,
    onClose,
    component,
    className,
    modalName,
    trigger,
    componentProps,
}: Props) {
    const pathname = usePathname()
    const router = useRouter()
    const [open, setOpen] = React.useState(false)
    const { isDesktop } = useResponsive()

    const handleClose = () => {
        setOpen(false)
        if (onClose) onClose()
    }

    React.useEffect(() => {
        if (openComponent) setOpen(openComponent)
    }, [openComponent])

    const ComponentWithClose =
        typeof component === 'function' ? component : () => component

    const handleDialog = () => {
        setOpen(!open)
        if (!!open) router.push(pathname)
    }
    if (isDesktop) {
        return (
            <Dialog open={open} onOpenChange={handleDialog}>
                <DialogTrigger asChild>{trigger}</DialogTrigger>
                <DialogContent
                    className={cn(
                        'flex h-[70vh] w-[70vw] max-w-[70vw] flex-col justify-start overflow-y-auto !rounded-2xl bg-white',
                        className
                    )}
                >
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-black">
                            {modalName}
                        </DialogTitle>
                    </DialogHeader>
                    <ComponentWithClose
                        handleClose={handleClose}
                        {...componentProps}
                    />
                </DialogContent>
            </Dialog>
        )
    }

    return (
        <Drawer open={open} onOpenChange={handleDialog}>
            <DrawerTrigger asChild>{trigger}</DrawerTrigger>
            <DrawerContent
                className={cn(
                    'left-0 flex h-auto w-full max-w-[100vw] justify-start rounded-t-3xl bg-white p-4',
                    className
                )}
            >
                <DrawerHeader className="flex flex-row justify-between text-left">
                    <Button
                        variant="ghost"
                        onClick={handleClose}
                        className="hidden"
                    >
                        <ArrowLeft />
                    </Button>
                    <DrawerTitle className="text-2xl font-bold text-black">
                        {modalName}
                    </DrawerTitle>
                    <div />
                </DrawerHeader>
                <ComponentWithClose
                    handleClose={handleClose}
                    {...componentProps}
                />
            </DrawerContent>
        </Drawer>
    )
}

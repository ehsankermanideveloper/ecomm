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

<<<<<<< HEAD
import { cn } from '@/lib/utils'
import { ArrowLeft } from 'iconsax-react'
import { useMediaQuery } from 'usehooks-ts'

type Props = {
    open?: boolean
=======
import { useMediaQuery } from 'usehooks-ts'
import { cn } from '@/lib/utils'
import { ArrowLeft } from 'iconsax-react'

type Props = {
>>>>>>> origin/refactor/ECDEV-279-optionProduct&shareLink
    onClose?: () => void
    trigger: React.ReactNode
    modalName: string
    className?: string
    closeBack?: boolean
    component:
        | React.ReactNode
        | (({ handleClose }: { handleClose: () => void }) => React.ReactNode)
}

export default function Modal2({
    onClose,
<<<<<<< HEAD
    open: openComponent,
=======
>>>>>>> origin/refactor/ECDEV-279-optionProduct&shareLink
    component,
    className,
    modalName,
    trigger,
}: Props) {
    const [open, setOpen] = React.useState(false)
    const isDesktop = useMediaQuery('(min-width: 1024px)')

    const handleClose = () => {
        setOpen(false)
        if (onClose) onClose()
    }

    const ComponentWithClose =
        typeof component === 'function' ? component : () => component

    if (isDesktop) {
        return (
            <Dialog open={open} onOpenChange={setOpen}>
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
                    <ComponentWithClose handleClose={handleClose} />
                </DialogContent>
            </Dialog>
        )
    }

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>{trigger}</DrawerTrigger>
            <DrawerContent
                className={cn(
<<<<<<< HEAD
                    'left-0 flex h-auto w-[100vw] max-w-[100vw] justify-start overflow-y-auto rounded-none bg-white',
=======
                    'left-0 flex h-[100vh] w-[100vw] !max-w-[100vw] justify-start overflow-y-auto rounded-none bg-white',
>>>>>>> origin/refactor/ECDEV-279-optionProduct&shareLink
                    className
                )}
            >
                <DrawerHeader className="flex flex-row justify-between text-left">
                    <Button variant="ghost" onClick={handleClose}>
                        <ArrowLeft />
                    </Button>
                    <DrawerTitle className="text-2xl font-bold text-black">
                        {modalName}
                    </DrawerTitle>
                    <div />
                </DrawerHeader>
                <ComponentWithClose handleClose={handleClose} />
            </DrawerContent>
        </Drawer>
    )
}

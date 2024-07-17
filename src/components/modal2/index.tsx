'use client'
import * as React from 'react'

import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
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

import { useMediaQuery } from 'usehooks-ts'
import { cn } from '@/lib/utils'
import { ArrowLeft } from 'iconsax-react'

type Props = {
    trigger: React.ReactNode
    modalName: string
    className?: string
    closeBack?: boolean
    component: React.ReactNode
}

export default function Modal2({
    component,
    className,
    modalName,
    trigger,
}: Props) {
    const [open, setOpen] = React.useState(false)
    const isDesktop = useMediaQuery('(min-width: 1024px)')

    const handleClose = () => {
        setOpen(false)
    }

    if (isDesktop) {
        return (
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>{trigger}</DialogTrigger>
                <DialogContent
                    className={cn(
                        'flex h-full flex-col justify-start !rounded-2xl',
                        className
                    )}
                >
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-black">
                            {modalName}
                        </DialogTitle>
                    </DialogHeader>
                    {component}
                </DialogContent>
            </Dialog>
        )
    }

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>{trigger}</DrawerTrigger>
            <DrawerContent
                className={cn(
                    'flex justify-start overflow-y-auto rounded-none bg-white h-[100vh]',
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
                {component}
            </DrawerContent>
        </Drawer>
    )
}

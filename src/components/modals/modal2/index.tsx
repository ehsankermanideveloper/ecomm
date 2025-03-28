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

import { AuthModal } from '@/components/auth/AuthModal'
import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { usePathname, useRouter } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'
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
    isAuth?: boolean
    closeTime?: number
    isDialog?: boolean
}

export default function Modal2({
    open: openComponent,
    onClose,
    component,
    className,
    modalName,
    trigger,
    componentProps,
    isAuth,
    closeTime,
    isDialog,
}: Props) {
    const pathname = usePathname()
    const router = useRouter()
    const dir = useDir()
    const [open, setOpen] = React.useState<boolean>(false)
    const authData = useAppSelector(selectAuth)
    const user = authData?.user
    const { isDesktop } = useResponsive()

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
            if (pathname.includes('product')) {
                router.push((pathname + window.location.search) as any)
            }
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

    return isDesktop || isDialog ? (
        <Dialog open={open} onOpenChange={handleDialog}>
            <DialogTrigger asChild dir={dir}>
                {trigger}
            </DialogTrigger>
            <DialogContent
                dir={dir}
                className={cn(
                    'flex h-[70vh] w-[70vw] max-w-[70vw] flex-col justify-start overflow-y-auto !rounded-2xl bg-white',
                    className
                )}
            >
                <DialogHeader dir={dir}>
                    {modalName ? (
                        <DialogTitle
                            className="text-start text-2xl font-bold text-black"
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

                {isAuth && user === null ? (
                    <AuthModal />
                ) : (
                    <ComponentWithClose
                        handleClose={handleClose}
                        {...componentProps}
                    />
                )}
            </DialogContent>
        </Dialog>
    ) : (
        <Drawer open={open} onOpenChange={handleDialog}>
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

                {isAuth && user === null ? (
                    <AuthModal />
                ) : (
                    <ComponentWithClose
                        handleClose={handleClose}
                        {...componentProps}
                    />
                )}
            </DrawerContent>
        </Drawer>
    )
}

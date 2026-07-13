'use client'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import * as React from 'react'

import { AuthModal } from '@/components/auth/AuthModal'
import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { usePathname, useRouter } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'
import { Add } from 'iconsax-react'
import useParams from '@/components/auth/hooks/useParams'
import useMounted from '@/hooks/useMounted'


type Props = {
    open?: boolean
    onClose?: () => void
    trigger?: React.ReactNode
    triggerClassName?: string
    modalName: React.ReactNode
    className?: string
    onCloseUrl?: string | null
    component:
        | React.ReactNode
        | (({ handleClose }: { handleClose: () => void }) => React.ReactNode)
    componentProps?: any
    isAuth?: boolean
    /** Pass true when the rendered component owns its own close button (e.g. AuthModal) */
    hideDialogCloseButton?: boolean
}

export default function CustomModal({
    open: openComponent,
    onClose,
    component,
    className,
    modalName,
    trigger,
    triggerClassName,
    componentProps,
    isAuth,
    onCloseUrl,
    hideDialogCloseButton = false,
}: Props) {
    const mounted = useMounted()

    const { clearParams } = useParams()
    const router = useRouter()
    const dir = useDir()
    const [open, setOpen] = React.useState(false)
    const authData = useAppSelector(selectAuth)
    const user = authData?.user
    const { isDesktop } = useResponsive()

    const handleClose = () => {
        setOpen(false)
        if (onClose) {
            onClose()
        }
        if (onCloseUrl) {
            //@ts-ignore
            router.push(onCloseUrl)
        }
    }

    React.useEffect(() => {
        if (openComponent) setOpen(openComponent)
    }, [openComponent])

    const ComponentWithClose =
        typeof component === 'function' ? component : () => component

    const handleDialog = (e: boolean) => {
        setOpen(e)

        if (e === false) handleClose()

        if (!!open && !onCloseUrl) clearParams()
    }
    if (!mounted && trigger)
        return <p className={cn('w-full p-0', triggerClassName)}>{trigger}</p>

    if (isDesktop) {
        return (
            <Dialog open={open} onOpenChange={handleDialog}>
                {trigger && (
                    <DialogTrigger asChild dir={dir}>
                        {trigger}
                    </DialogTrigger>
                )}
                <DialogContent
                    aria-describedby="show modal"
                    dir={dir}
                    showCloseButton={!hideDialogCloseButton}
                    className={cn(
                        'flex h-[70vh] w-[70vw] max-w-[70vw] flex-col justify-start overflow-y-auto !rounded-2xl bg-white',
                        className
                    )}
                >
                    {modalName && (
                        <DialogHeader dir={dir}>
                            <DialogTitle
                                className="text-start text-2xl font-bold text-black"
                                dir={dir}
                            >
                                {modalName}
                            </DialogTitle>
                        </DialogHeader>
                    )}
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
        )
    }

    if (open)
        return (
            <div
                className={cn(
                    'fixed bottom-4 left-0 right-0 top-0 z-[100] w-full max-w-full bg-white p-4 pb-32',
                    className
                )}
            >
                {(modalName || !hideDialogCloseButton) && (
                    <div className="my-2 flex flex-row justify-between">
                        <span className="text-2xl font-bold">{modalName}</span>
                        {!hideDialogCloseButton && (
                            <Button variant="ghost" onClick={handleClose}>
                                <Add
                                    className="rotate-45 text-black"
                                    size={'2rem'}
                                />
                            </Button>
                        )}
                    </div>
                )}
                {isAuth && user === null ? (
                    <AuthModal />
                ) : (
                    <ComponentWithClose
                        handleClose={handleClose}
                        {...componentProps}
                    />
                )}
            </div>
        )
    else if (trigger)
        return (
            <div
                className={cn('w-full p-0', triggerClassName)}
                onClick={() => setOpen(!open)}
            >
                {trigger}
            </div>
        )
    else return null
}

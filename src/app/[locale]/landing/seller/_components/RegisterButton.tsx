'use client'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogOverlay,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import RegisterForm from './RegisterForm'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import Modal2 from '@/components/modals/modal2'
import useResponsive from '@/lib/useResponsive'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerOverlay,
    DrawerTitle,
    DrawerTrigger,
} from '@/components/ui/drawer'
import useDir from '@/hooks/useDir'
const sellerLink = process.env.NEXT_PUBLIC_SELLER_URL

type Props = {
    title?: string
    className?: string
}
export default function RegisterButton({ title, className }: Props) {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const dir = useDir()

    return (
        <a href={sellerLink}>
            <Button
                type="button"
                className={cn(
                    'rounded-xl bg-[#22252B] px-4 py-2 font-medium text-white',
                    className
                )}
            >
                {title ?? t('register')}
            </Button>
        </a>
    )

    if (isDesktop)
        return (
            <Dialog>
                <DialogTrigger asChild dir={dir}>
                    <Button
                        type="button"
                        className={cn(
                            'rounded-xl bg-[#22252B] px-4 py-2 font-medium text-white',
                            className
                        )}
                    >
                        {title ?? t('register')}
                    </Button>
                </DialogTrigger>
                <DialogContent
                    className={cn(
                        'flex max-h-[90vh] w-[94%] max-w-sm flex-grow flex-col justify-start overflow-y-auto !rounded-2xl bg-white sm:w-full'
                    )}
                    dir={dir}
                >
                    <DialogOverlay
                        asChild
                        className="bg-gradient-to-b from-white/30 to-black/30 backdrop-blur-md"
                    />
                    <DialogHeader>
                        <DialogTitle className="text-start text-xl font-bold text-grayscale-950">
                            {t('free-registration')}
                        </DialogTitle>
                    </DialogHeader>
                    <RegisterForm />
                </DialogContent>
            </Dialog>
        )

    return (
        <Drawer>
            <DrawerTrigger asChild>
                <Button
                    type="button"
                    className={cn(
                        'rounded-xl bg-[#22252B] px-4 py-2 font-medium text-white',
                        className
                    )}
                >
                    {title ?? t('register')}
                </Button>
            </DrawerTrigger>

            <DrawerContent className="px-4 pb-10" dir={dir}>
                <DrawerOverlay
                    asChild
                    className="bg-gradient-to-b from-white/30 to-black/30 backdrop-blur-md"
                />

                <DrawerHeader>
                    <DrawerTitle className="text-start text-xl font-bold text-grayscale-950">
                        {t('free-registration')}
                    </DrawerTitle>
                </DrawerHeader>
                <RegisterForm />
            </DrawerContent>
        </Drawer>
    )
}

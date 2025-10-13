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

type Props = {
    title?: string
    className?: string
}
export default function RegisterButton({ title, className }: Props) {
    const t = useTranslations()
    return (
        <Dialog modal>
            <DialogTrigger asChild dir="rtl">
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
}

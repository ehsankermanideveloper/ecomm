import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { FC } from 'react'

interface IKYC2FA {
    className?: string
}

export const KYC2FA: FC<IKYC2FA> = ({ className }) => {
    return (
        <div className={cn('flex items-end justify-between', className)}>
            <div className="text-grayscale-700">
                <strong className="text-grayscale-900 font-semibold">احراز هویت دو مرحله‌ای (2FA)</strong>
                <p>
                   با اضافه کردن یک لایه امنیتی اضافی هنگام ورود به سیستم، از حساب خود محافظت کنید.
                    </p>
            </div>
            <Button type="button" size={'sm'} variant={'secondary'}>
               فعال سازی 2FA
            </Button>
        </div>
    )
}

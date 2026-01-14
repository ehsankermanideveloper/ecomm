'use client'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

interface ILogin2FA {
    className?: string
}

export const Login2FA: FC<ILogin2FA> = ({ className }) => {
    const t = useTranslations()
    return (
        <div className={cn('flex items-end justify-between', className)}>
            <div className="space-y-1 text-grayscale-700">
                <strong className="text-grayscale-900 font-semibold">
                    {t('login-2FA')}
                </strong>
                <div className="flex items-center gap-2 text-sm">
                    <Checkbox />
                    {t('login-otp')}
                </div>
            </div>
        </div>
    )
}

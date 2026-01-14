'use client'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

interface IKYC2FA {
    className?: string
}

export const KYC2FA: FC<IKYC2FA> = ({ className }) => {
    const t = useTranslations()
    return (
        <div className={cn('flex items-end justify-between', className)}>
            <div className="text-grayscale-700">
                <strong className="font-semibold text-grayscale-900">
                    {t('kyc-2FC')}
                </strong>
                <p>{t('kyc-2FA-description')}</p>
            </div>
            <Button type="button" size={'sm'} variant={'secondary'}>
                {t('active-2FA')}
            </Button>
        </div>
    )
}

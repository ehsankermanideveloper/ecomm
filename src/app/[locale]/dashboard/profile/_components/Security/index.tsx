'use client'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import { ChangePassword } from './ChangePassword'
import useResponsive from '@/lib/useResponsive'

interface ISecurity {
    className?: string
}

export const Security: FC<ISecurity> = ({ className }) => {
    const t = useTranslations()
    return (
        <SectionDivider
            title={t('security')}
            className={cn('grid gap-5 max-md:bg-white max-md:rounded-2xl max-md:p-4', className)}
        >
            <ChangePassword />

            {/* <Login2FA /> */}

            {/* <KYC2FA /> */}
        </SectionDivider>
    )
}

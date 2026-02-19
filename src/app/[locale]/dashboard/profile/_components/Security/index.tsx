'use client'
import { cn } from '@/lib/utils'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import { ChangePassword } from './ChangePassword'
import { KYC2FA } from './KYC2FA'
import { Login2FA } from './Login2FA'
import { useTranslations } from 'next-intl'

interface ISecurity {
    className?: string
}

export const Security: FC<ISecurity> = ({ className }) => {
    const t = useTranslations()
    return (
        <SectionDivider
            title={t('security')}
            className={cn('grid gap-5', className)}
        >
            <ChangePassword />

            {/* <Login2FA /> */}

            {/* <KYC2FA /> */}
        </SectionDivider>
    )
}

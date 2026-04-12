'use client'

import LayoutMobile from '@/components/mobileLayout'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import { type FC } from 'react'
import { AccountDelete } from './deleteAccount'
import { Information } from './information'
import { Privacy } from './privacy'
import { Security } from './Security'
import { Setting } from './Setting'
import useResponsive from '@/lib/useResponsive'

interface CustomerProfileProps {}

const CustomerProfile: FC<CustomerProfileProps> = ({}) => {
    const t = useTranslations()
    const {isDesktop} = useResponsive()
    const { userData } = useUserData()

    if (!userData) return

    return (
        <LayoutMobile title={t('profile')} backUrl="/dashboard/overview" className='md:bg-white z-10 max-md:gap-4'  >
            {isDesktop && (
            <div className="mb-5 space-y-1" >
                <strong className="text-xl text-grayscale-950">
                    {t('profileManagement')}
                </strong>
                <p className="text-grayscale-700">
                    {t('profileManagement-description')}
                </p>
            </div>)}
            <Information  />
            <Security />
            <Setting />

            <AccountDelete />

            <Privacy />
        </LayoutMobile>
    )
}
export default CustomerProfile

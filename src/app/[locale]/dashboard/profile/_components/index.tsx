'use client'

import LayoutMobile from '@/components/mobileLayout'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import { type FC } from 'react'
import { AccountDelete } from './account-delete'
import { Information } from './information'
import { Privacy } from './privacy'
import { Security } from './Security'
import { Setting } from './Setting'

interface CustomerProfileProps {}

const CustomerProfile: FC<CustomerProfileProps> = ({}) => {
    const t = useTranslations()
    const { userData, user } = useUserData()

    // useEffect(() => {
    //     refetch()
    // }, [])

    if (!userData) return

    return (
        <LayoutMobile title={t('profile')} backUrl="/dashboard/overview">
            <div className="mb-5 space-y-1">
                <strong className="text-xl text-grayscale-950">
                    {t('profileManagement')}
                </strong>
                <p className="text-grayscale-700">
                    {t('profileManagement-description')}
                </p>
            </div>
            <Information user={user} />
            <Security />
            <Setting />

            <AccountDelete userData={userData} />

            <Privacy />
        </LayoutMobile>
    )
}
export default CustomerProfile

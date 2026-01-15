'use client'

import LayoutMobile from '@/components/mobileLayout'
import ShowDateAndTime from '@/components/ShowDateAndTime'

import { AccountDelete } from '@/app/[locale]/dashboard/profile/_components/account-delete'
import { Information } from '@/app/[locale]/dashboard/profile/_components/information'
import { Security } from '@/app/[locale]/dashboard/profile/_components/Security'
import { Setting } from '@/app/[locale]/dashboard/profile/_components/Setting'
import useUserData from '@/queries/user/useUserData'
import { Danger, Edit, Lock } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import ChangePasswordForm from './component/ChangePasswordForm'
import CreatePasswordForm from './component/CreatePasswordForm'
import EditBirthDateForm from './component/EditBirthDateForm'
import EditEmail from './component/editEmail'
import EditFirstLastName from './component/EditFirstLastName'
import EditPhoneNumber from './component/editPhoneNumber'
import SellerPortalShowField from './component/SellerPortalShowField'
import { Privacy } from '@/app/[locale]/dashboard/profile/_components/privacy'

interface CustomerProfileProps {}

const CustomerProfile: FC<CustomerProfileProps> = ({}) => {
    const t = useTranslations()
    const { userData, user, refetch } = useUserData()

    // Get sellerPortal status from user data
    const sellerPortal = user?.sellerPortal

    /**
     * Generates the modal icon based on whether it's a seller portal field
     * @param {boolean} isSellerPortal - Whether the field is for seller portal
     * @param {React.ReactNode} [fallbackIcon] - Optional fallback icon for special cases like password
     * @returns {React.ReactNode} The appropriate icon component
     */
    const getModalIcon = (
        isSellerPortal: boolean,
        fallbackIcon?: React.ReactNode
    ): React.ReactNode => {
        if (fallbackIcon) {
            return fallbackIcon
        }

        return isSellerPortal ? (
            <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                <Danger size={20} className="text-warning-600" />
            </div>
        ) : (
            <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                <Edit size={20} className="text-warning-600" />
            </div>
        )
    }

    useEffect(() => {
        refetch()
    }, [])

    if (!userData) return

    return (
        <LayoutMobile title={t('profile')} backUrl="/dashboard/overview">
            <div className='space-y-1 mb-5'>
                <strong className='text-grayscale-950 text-xl'>{t('profileManagement')}</strong>
                <p className='text-grayscale-700'>
                   {t('profileManagement-description')}
                    </p>
            </div>
            <Information userData={userData} />
            <Security />
            <Setting />
            <div className="grid w-full grid-cols-12 gap-2 divide-y-2 py-8 lg:gap-6 lg:divide-y-0 hidden">
                <SellerPortalShowField
                    className="col-span-12 lg:col-span-6"
                    label={t('firstName-lastName')}
                    value={userData?.firstName + ' ' + userData?.lastName}
                    editForm={EditFirstLastName}
                    sellerPortal={sellerPortal}
                    modalName={getModalIcon(!!sellerPortal)}
                />
                {/* <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Id Number"
                    value={userData?.idNumber}
                    status={userData?.verifiedIdNumber}
                    editForm={EditIdNumber}
                /> */}
                <SellerPortalShowField
                    className="col-span-12 lg:col-span-6"
                    valueStyle={{ direction: 'ltr' }}
                    label={t('phone-number')}
                    value={userData?.phone ?? ''}
                    status={userData?.verifiedPhone}
                    editForm={EditPhoneNumber}
                    sellerPortal={sellerPortal}
                    modalName={getModalIcon(!!sellerPortal)}
                />
                <SellerPortalShowField
                    className="col-span-12 lg:col-span-6"
                    label={t('email')}
                    value={userData?.email ?? ''}
                    status={userData?.verifiedEmail}
                    editForm={EditEmail}
                    sellerPortal={sellerPortal}
                    modalName={getModalIcon(!!sellerPortal)}
                />
                <SellerPortalShowField
                    className="col-span-12 lg:col-span-6"
                    label={
                        userData?.hasPassword
                            ? t('password-change')
                            : t('password-create')
                    }
                    value={'************'}
                    editForm={
                        userData?.hasPassword
                            ? ChangePasswordForm
                            : CreatePasswordForm
                    }
                    sellerPortal={sellerPortal}
                    modalName={
                        <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                            <Lock size={20} className="text-warning-600" />
                        </div>
                    }
                />
                {/* <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Your Bank Account"
                    value={'AE03 0671 2345 6789 0123 456'}
                    status={VerifyStatus.REJECTED}
                /> */}
                <SellerPortalShowField
                    className="col-span-12 lg:col-span-6"
                    label={t('birthday-your')}
                    value={
                        <ShowDateAndTime date={userData?.birthDate} showDate />
                    }
                    editForm={EditBirthDateForm}
                    sellerPortal={sellerPortal}
                    modalName={getModalIcon(!!sellerPortal)}
                />
                {/* <ShowField
                    className="col-span-12 lg:col-span-6 "
                    label="Tax Code"
                    value={''}
                /> */}
                {/* <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Your Job"
                    value={''}
                /> */}
            </div>

            <AccountDelete userData={userData} />

            <Privacy />

        </LayoutMobile>
    )
}
export default CustomerProfile

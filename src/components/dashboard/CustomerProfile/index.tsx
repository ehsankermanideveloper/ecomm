'use client'

import { format } from 'date-fns'
import { Edit, Lock } from 'iconsax-react'
import { type FC } from 'react'
import ChangePasswordForm from './component/ChangePasswordForm'
import EditBirthDateForm from './component/EditBirthDateForm'
import EditEmail from './component/editEmail'
import EditFirstLastName from './component/EditFirstLastName'
import EditPhoneNumber from './component/editPhoneNumber'
import ShowField from './component/ShowField'
import { useTranslations } from 'next-intl'
import CreatePasswordForm from './component/CreatePasswordForm'
import useUserData from '@/queries/user/useUserData'
import HeaderMobile from '@/components/mobileLayout/headerMobile'

interface CustomerProfileProps {}

const CustomerProfile: FC<CustomerProfileProps> = ({}) => {
    const t = useTranslations()
    const { user } = useUserData()
    const userData = user?.user
    return (
        userData && (
            <>
                <HeaderMobile
                    title={t('profileManagement')}
                    className="col-span-12 lg:hidden"
                    backLink="/dashboard"
                />
                <div className="grid w-full grid-cols-12 gap-2 divide-y-2 px-4 py-8 lg:gap-6 lg:divide-y-0">
                    <ShowField
                        className="col-span-12 lg:col-span-6"
                        label={t('firstName-lastName')}
                        value={userData?.firstName + ' ' + userData?.lastName}
                        editForm={EditFirstLastName}
                        modalName={
                            <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                                <Edit size={20} className="text-warning-600" />
                            </div>
                        }
                    />
                    {/* <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Id Number"
                    value={userData?.idNumber}
                    status={userData?.verifiedIdNumber}
                    editForm={EditIdNumber}
                /> */}
                    <ShowField
                        className="col-span-12 lg:col-span-6"
                        label={t('phone-number')}
                        value={userData?.phone ?? ''}
                        status={userData?.verifiedPhone}
                        editForm={EditPhoneNumber}
                        modalName={
                            <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                                <Edit size={20} className="text-warning-600" />
                            </div>
                        }
                    />
                    <ShowField
                        className="col-span-12 lg:col-span-6"
                        label={t('email')}
                        value={userData?.email ?? ''}
                        status={userData?.verifiedEmail}
                        editForm={EditEmail}
                        modalName={
                            <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                                <Edit size={20} className="text-warning-600" />
                            </div>
                        }
                    />
                    <ShowField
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
                    <ShowField
                        className="col-span-12 lg:col-span-6"
                        label={t('birthday-your')}
                        value={
                            userData?.birthDate
                                ? format(userData?.birthDate, 'yyyy,MMM,dd')
                                : ''
                        }
                        editForm={EditBirthDateForm}
                        modalName={
                            <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                                <Edit size={20} className="text-warning-600" />
                            </div>
                        }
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
            </>
        )
    )
}
export default CustomerProfile

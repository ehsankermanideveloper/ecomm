'use client'

import { UserDeletionRequestStatusEnum } from '@/_types/user'
import LayoutMobile from '@/components/mobileLayout'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import { Button } from '@/components/ui/button'
import { useRouter } from '@/navigation'
import useProfile from '@/queries/profile/useProfile'

import { Edit, Lock, Danger } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import { toast } from 'react-toastify'
import useLocaleDateFNS from '../../../hooks/useLocaleDateFNS'
import AccountDeletionPanel from '../deleteAccount/AccountDeletonPanel'
import ChangePasswordForm from './component/ChangePasswordForm'
import CreatePasswordForm from './component/CreatePasswordForm'
import EditBirthDateForm from './component/EditBirthDateForm'
import EditEmail from './component/editEmail'
import EditFirstLastName from './component/EditFirstLastName'
import EditPhoneNumber from './component/editPhoneNumber'
import ShowField from './component/ShowField'
import SellerPortalShowField from './component/SellerPortalShowField'
import useUserData from '@/queries/user/useUserData'

interface CustomerProfileProps {}

const CustomerProfile: FC<CustomerProfileProps> = ({}) => {
    const router = useRouter()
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

    const { date, time } = useLocaleDateFNS(new Date(), {
        dateFormat: 'd MMMM, yyyy',
        timeFormat: 'HH:mm',
    })

    const { cancelDeletion } = useProfile()

    const handleCancelRequest = () => {
        cancelDeletion.mutateAsync(undefined, {
            onSuccess: (res) => {
                if (res.success) {
                    router.push('/')
                    refetch()
                }

                toast[res.success ? 'success' : 'warn'](res.snackbar?.message)
            },
        })
    }

    return (
        userData && (
            <LayoutMobile title={t('profile')} backUrl="/dashboard/overview">
                <div className="grid w-full grid-cols-12 gap-2 divide-y-2 py-8 lg:gap-6 lg:divide-y-0">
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
                            <ShowDateAndTime
                                date={userData?.birthDate}
                                showDate
                            />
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

                <div className="space-y-10">
                    <div className="relative flex items-center border-t">
                        <div className="absolute z-10 bg-white py-0.5 pe-2 font-semibold text-grayscale-900">
                            {t('account')}
                        </div>
                    </div>
                    {userData?.deletionRequestStatus &&
                        userData?.deletionRequestStatus !==
                            UserDeletionRequestStatusEnum.CANCELED && (
                            <AccountDeletionPanel
                                createdAt="2022-09-05T16:01:00Z"
                                endsAt={new Date(
                                    Date.now() +
                                        (userData?.deletionRequestRemaining ||
                                        userData?.deletionRequestRemaining == 0
                                            ? Number(
                                                  userData?.deletionRequestRemaining
                                              ) * 1000
                                            : 15 * 60 * 1000)
                                ).toISOString()}
                                onCancel={() => /* call your API */ {}}
                            />
                        )}

                    <div className="flex items-end justify-between">
                        <div className="space-y-3">
                            <p className="text-sm font-medium text-grayscale-950">
                                {t('account-status')}
                            </p>
                            <p className="text-sm text-grayscale-700">
                                {t('account-created')} {date} {t('at')} {time}
                            </p>
                        </div>
                        {userData?.deletionRequestStatus &&
                        userData?.deletionRequestStatus !==
                            UserDeletionRequestStatusEnum.CANCELED ? (
                            <Button
                                type="button"
                                className="text bg-error-50 text-error-700"
                                variant={'ghost'}
                                onClick={handleCancelRequest}
                                disabled={cancelDeletion.isPending}
                            >
                                {t('cancel-delete-request')}{' '}
                                {cancelDeletion.isPending ? '...' : ''}
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                className="text-xs font-semibold"
                                onClick={() =>
                                    router.push('/dashboard/profile/delete')
                                }
                            >
                                {t('close-my-account')}
                            </Button>
                        )}
                    </div>
                </div>
            </LayoutMobile>
        )
    )
}
export default CustomerProfile

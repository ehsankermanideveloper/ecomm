'use client'
import EditFirstLastName from '@/app/[locale]/dashboard/profile/_components/EditFirstLastName'
import EditPhoneNumber from '@/app/[locale]/dashboard/profile/_components/editPhoneNumber'
import SellerPortalShowField from '@/app/[locale]/dashboard/profile/_components/SellerPortalShowField'
import AvatarUpload from '@/components/avatarUpload'
import useResponsive from '@/lib/useResponsive'
import useUserData from '@/queries/user/useUserData'
import { Calendar1, Danger, Edit, IconProps, Sms, User } from 'iconsax-react'
import { Phone } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'
import EditAgeRangeForm from '../EditAgeRangeForm'
import { SectionDivider } from '../SectionDivider'
import EditEmail from '../editEmail'

interface IInformation {
    className?: string
}

export const Information: FC<IInformation> = ({ className }) => {
    const t = useTranslations()
    const { updateUserData, refetch, user } = useUserData()
    const { isDesktop } = useResponsive()

    const sellerPortal = user?.sellerPortal
    const userData = user?.user

    const handleUserAvatar = (avatarUrl: string) => {
        if (!avatarUrl) return
        updateUserData(
            { avatarUrl },
            {
                onSuccess(data, variables, context) {
                    if (data.success) refetch()
                },
            }
        )
    }

    const getModalIcon = (
        isSellerPortal: boolean,
        fallbackIcon?: React.ReactNode
    ): React.ReactNode => {
        if (isSellerPortal)
            return (
                <div className="-mt-3 flex aspect-square w-12 items-center justify-center rounded-full border-8 border-warning-50 bg-warning-100 text-warning-600">
                    <Danger size={20} />
                </div>
            )

        if (fallbackIcon)
            return (
                <div className="-mt-3 flex aspect-square w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-600">
                    {fallbackIcon}
                </div>
            )

        return null
    }

    const iconProps: IconProps = {
        variant: 'Outline',
        size: 20,
    }

    const isValidUrl = (src?: string) =>
        src?.startsWith('http://') || src?.startsWith('https://')

    const imageSrc = isValidUrl(userData?.avatarUrl ?? '')
        ? userData?.avatarUrl
        : '/images/icons/user.svg'

    return (
        <>
            <div className="space-y-5 max-md:rounded-2xl max-md:bg-white max-md:p-4 max-md:pb-0">
                {/* <Avatar
                    src={userData?.avatarUrl as string}
                    alt=""
                    className="h-24 w-24"
                    fallback={<User size={44} className="text-grayscale-700" />}
                /> */}

                <AvatarUpload
                    onFileSelect={(e) => {
                        if (e.link) handleUserAvatar(e.link)
                    }}
                    url={imageSrc!}
                />

                <SectionDivider title={t('person-info')}>
                    <SellerPortalShowField
                        Icon={<User {...iconProps} />}
                        label={t('name')}
                        value={userData?.firstName + ' ' + userData?.lastName}
                        editForm={EditFirstLastName}
                        sellerPortal={sellerPortal}
                        modalName={
                            isDesktop
                                ? getModalIcon(
                                      !!sellerPortal,
                                      <Edit size={20} />
                                  )
                                : t('edit-personal-information')
                        }
                        className='[&_span[datatype="title"]]:md:w-48'
                    />
                    {/* <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Id Number"
                    value={userData?.idNumber}
                    status={userData?.verifiedIdNumber}
                    editForm={EditIdNumber}
                /> */}

                    <SellerPortalShowField
                        Icon={<Sms {...iconProps} />}
                        label={t('email')}
                        value={userData?.email ?? ''}
                        status={userData?.verifiedEmail}
                        editForm={({ handleClose }) =>
                            userData?.email ? (
                                <EditPhoneNumber
                                    handleClose={handleClose}
                                    mode="email"
                                />
                            ) : (
                                <EditEmail handleClose={handleClose} />
                            )
                        }
                        sellerPortal={sellerPortal}
                        modalName={
                            isDesktop
                                ? getModalIcon(
                                      !!sellerPortal,
                                      <Edit size={20} />
                                  )
                                : userData?.email
                                  ? t('edit-email')
                                  : t('add-email')
                        }
                        className='[&_span[datatype="title"]]:md:w-48'
                    />

                    <SellerPortalShowField
                        Icon={<Phone {...iconProps} />}
                        valueStyle={{ direction: 'ltr' }}
                        label={t('phone-number')}
                        value={userData?.phone ?? ''}
                        status={userData?.verifiedPhone}
                        editForm={({ handleClose }) => (
                            <EditPhoneNumber
                                handleClose={handleClose}
                                mode="phone"
                            />
                        )}
                        sellerPortal={sellerPortal}
                        modalName={
                            isDesktop
                                ? getModalIcon(
                                      !!sellerPortal,
                                      <Edit size={20} />
                                  )
                                : t('edit-phone-number')
                        }
                        className='[&_span[datatype="title"]]:md:w-48'
                    />
                    {/* <SellerPortalShowField
                        Icon={<Calendar1 {...iconProps} />}
                        label={t('birthday-your')}
                        value={
                            <ShowDateAndTime
                                date={userData?.birthDate}
                                showDate
                            />
                        }
                        editForm={EditBirthDateForm}
                        sellerPortal={sellerPortal}
                        modalName={
                            isDesktop
                                ? getModalIcon(
                                      !!sellerPortal,
                                      <Edit size={20} />
                                  )
                                : t('edit-date-of-birth')
                        }
                        className='[&_span[datatype="title"]]:md:w-48'
                    /> */}

                    <SellerPortalShowField
                        Icon={<Calendar1 {...iconProps} />}
                        label={t('age-range-optional')}
                        value={
                            userData?.ageRange
                                ? userData?.ageRange?.replace(
                                      '_',
                                      ` ${t('to')} `
                                  ) +
                                  ' ' +
                                  t('year')
                                : ''
                        }
                        editForm={EditAgeRangeForm}
                        sellerPortal={sellerPortal}
                        modalName={
                            isDesktop
                                ? getModalIcon(
                                      !!sellerPortal,
                                      <Edit size={20} />
                                  )
                                : t('edit-date-of-birth')
                        }
                        className='[&_span[datatype="title"]]:md:w-48'
                    />
                </SectionDivider>
            </div>
        </>
    )
}

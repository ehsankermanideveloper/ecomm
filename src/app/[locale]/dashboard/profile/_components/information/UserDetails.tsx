'use client'
import SellerPortalPopup from '@/components/dashboard/CustomerProfile/component/SellerPortalPopup'
import Modal2 from '@/components/modals/modal2'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import { Button } from '@/components/ui/button'
import useQueryParamsNoReload from '@/hooks/useQueryParams'
import useUserData from '@/queries/user/useUserData'
import { Calendar, Call, Danger, Message, User } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC, useCallback, useState } from 'react'
import { Field } from './Field'
import { InitUserDataType } from '@/_types/user'

interface IUserDetails {
    className?: string
    userData?: InitUserDataType['user']
}

export const UserDetails: FC<IUserDetails> = ({ className ,userData}) => {
    const { setParam } = useQueryParamsNoReload()
    const t = useTranslations()

    const [isSeller, setIsSeller] = useState<boolean>(false)

    const { user } = useUserData()

    const sellerPortal = user?.sellerPortal

    const onCloseModal = ()=>setIsSeller(false)

    const handleEdit = useCallback(() => {
        if (sellerPortal) {
            setIsSeller(true)
        } else {
            setParam([{ name: 'status', value: 'edit' }])
        }
    }, [setParam,setIsSeller,sellerPortal])

    return (
        <>
            <ul className="space-y-2">
                <li>
                    <Field
                        Icon={User}
                        name={t('name')}
                        value={userData?.firstName + ' ' + userData?.lastName}
                    />
                </li>
                <li>
                    <Field
                        Icon={Message}
                        name={t('email')}
                        value={userData?.email}
                    />
                </li>
                <li>
                    <Field
                        Icon={Call}
                        name={t('phone')}
                        value={userData?.phone}
                    />
                </li>
                <li>
                    <Field
                        Icon={Calendar}
                        name={t('birthday')}
                        value={
                            <ShowDateAndTime
                                date={userData?.birthDate}
                                showDate
                            />
                        }
                    />
                </li>
            </ul>

            <div className="flex">
                <Button
                    type="button"
                    size={'sm'}
                    variant={'secondary'}
                    className="ms-auto"
                    onClick={handleEdit}
                >
                    {t('profile-edit')}
                </Button>
            </div>

            <Modal2
                open={isSeller}
                onClose={onCloseModal}
                trigger
                component={
                    <SellerPortalPopup
                        onClose={onCloseModal}
                    />
                }
                className="max-w-sm"
                modalName={
                    <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                        <Danger size={20} className="text-warning-600" />
                    </div>
                }
            />
        </>
    )
}

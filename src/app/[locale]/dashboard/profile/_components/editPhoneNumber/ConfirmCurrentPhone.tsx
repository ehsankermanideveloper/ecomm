'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import type { ContactType } from './types'

interface ConfirmCurrentPhoneProps {
    contactType?: ContactType
    onConfirm: () => void
    isLoading: boolean
    handleClose?: () => void
}

const ConfirmCurrentPhone: FC<ConfirmCurrentPhoneProps> = ({
    contactType = 'phone',
    onConfirm,
    isLoading,
    handleClose,
}) => {
    const t = useTranslations()
    const { user } = useUserData()
    const currentContact =
        contactType === 'email'
            ? user?.user?.email || ''
            : user?.user?.phone || ''

    const titleKey =
        contactType === 'email'
            ? 'confirm-current-email'
            : 'confirm-current-phone'
    const descriptionKey =
        contactType === 'email'
            ? 'verify-current-email-description'
            : 'confirm-current-phone-description'

    return (
        <div className="flex w-full flex-col gap-6 max-md:h-full md:max-w-md">
            <div>
                <h3 className="text-lg font-semibold text-grayscale-950">
                    {t(titleKey)}
                </h3>
                <p className="mt-1 text-sm text-grayscale-700">
                    {t.rich(descriptionKey, {
                        phone: () => (
                            <span dir="ltr" className="text-primary-600">
                                {currentContact}
                            </span>
                        ),
                    })}
                </p>
            </div>

            {/* <div className="rounded-lg bg-gray-50 p-4">
                <p
                    className="text-center text-lg font-medium text-grayscale-900"
                    dir="ltr"
                >
                    {currentPhone}
                </p>
            </div> */}

            <div className="mt-auto grid grid-cols-2 gap-3">
                <Button
                    onClick={handleClose}
                    variant="outline"
                    className="rounded-xl text-grayscale-700"
                >
                    {t('cancel')}
                </Button>

                <Button
                    onClick={onConfirm}
                    disabled={isLoading}
                    variant="default"
                    className="rounded-xl"
                >
                    {isLoading ? t('loading') : t('get-code-confirm')}
                </Button>
            </div>
        </div>
    )
}

export default ConfirmCurrentPhone

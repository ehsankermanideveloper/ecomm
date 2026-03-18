'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'

interface ConfirmCurrentPhoneProps {
    onConfirm: () => void
    isLoading: boolean
    handleClose?: () => void
}

const ConfirmCurrentPhone: FC<ConfirmCurrentPhoneProps> = ({
    onConfirm,
    isLoading,
    handleClose,
}) => {
    const t = useTranslations()
    const { user } = useUserData()
    const currentPhone = user?.user?.phone || ''

    return (
        <div className="flex w-full flex-col gap-6 max-md:h-full md:max-w-md">
            <div className="flex flex-col items-start gap-4 text-center">
                {/* Icon phone */}
                {/* <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                    <Phone size={32} />
                </div> */}

                <div>
                    <h3 className="text-lg font-semibold text-grayscale-950">
                        {t('confirm-current-phone') || t('edit-phone-number')}
                    </h3>
                    <p className="mt-1 text-sm text-grayscale-700">
                        {t.rich('confirm-current-phone-description', {
                            phone: () => (
                                <span dir="ltr" className="text-primary-600">
                                    {currentPhone}
                                </span>
                            ),
                        }) || t('verification-code-message')}
                    </p>
                </div>
            </div>

            {/* <div className="rounded-lg bg-gray-50 p-4">
                <p
                    className="text-center text-lg font-medium text-grayscale-900"
                    dir="ltr"
                >
                    {currentPhone}
                </p>
            </div> */}

            <div className="flex gap-3">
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

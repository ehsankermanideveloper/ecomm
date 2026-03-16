'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'
import { Phone } from 'lucide-react'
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
            <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                    <Phone size={32} />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-grayscale-950">
                        {t('confirm-current-phone') || t('edit-phone-number')}
                    </h3>
                    <p className="mt-1 text-sm text-grayscale-700">
                        {t('confirm-current-phone-description') ||
                            t('verification-code-message')}
                    </p>
                </div>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
                <p
                    className="text-center text-lg font-medium text-grayscale-900"
                    dir="ltr"
                >
                    {currentPhone}
                </p>
            </div>

            <div className="flex flex-col gap-3">
                <Button
                    onClick={onConfirm}
                    disabled={isLoading}
                    variant="default"
                    className="w-full rounded-xl"
                >
                    {isLoading ? t('loading') : t('get-code')}
                </Button>

                <Button
                    onClick={handleClose}
                    variant="secondary"
                    className="w-full rounded-xl"
                >
                    {t('cancel')}
                </Button>
            </div>
        </div>
    )
}

export default ConfirmCurrentPhone

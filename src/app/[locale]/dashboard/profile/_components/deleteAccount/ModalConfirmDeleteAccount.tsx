'use client'

import { Button } from '@/components/ui/button'
import { Edit2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'

type Props = {
    onClose?: () => void
    onConfirm?: () => void
    loading?: boolean
}

export default function ModalConfirmDeleteAccount({
    onClose,
    onConfirm,
    loading,
}: Props) {
    const t = useTranslations()

    return (
        <div className="flex flex-col gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-8 border-error-50 bg-error-100">
                <Edit2 size="20" className="text-error-500" />
            </div>

            <div>
                <p className="text-lg font-semibold text-grayscale-900">
                    {t('delete-account-confirm')}
                </p>
                <p className="text-sm text-grayscale-700">
                    {t('delete-account-warning')}
                </p>
            </div>

            <div className="mt-3 flex gap-4">
                <Button variant="outline" onClick={onClose}>
                    {t('cancel')}
                </Button>

                <Button
                    variant="destructive"
                    onClick={onConfirm}
                    loading={loading}
                >
                    {t('delete-account')}
                </Button>
            </div>
        </div>
    )
}
import { Button } from '@/components/ui/button'
import { Edit2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React from 'react'

type Props = { onClose?: () => void }

export default function ModalConfirmDeleteAccount({ onClose }: Props) {
    const t = useTranslations()
    return (
        <div className="relative flex flex-col gap-4">
            <div className="-mt-4 flex h-12 w-12 items-center justify-center rounded-full border-8 border-error-50 bg-error-100">
                <Edit2 size="20" className="text-error-500" />
            </div>
            <p className="text-lg font-semibold text-grayscale-900">
                {t('delete-account-confirm')}
            </p>
            <strong className="text-grayscale-800">
                {t('delete-account-warning')}
            </strong>
            <ul className="list-inside list-disc space-y-2 ps-2 text-sm text-grayscale-700">
                <li>{t('delete-account-services')}</li>
                <li>{t('delete-account-history')}</li>
            </ul>
            <div className="mt-3 flex items-center gap-4">
                <Button
                    type="button"
                    variant="outline"
                    className="text-grayscale-900"
                    onClick={onClose}
                >
                    {t('cancel')}
                </Button>
                <Button
                    type="button"
                    variant="destructive"
                    className="bg-error-800"
                >
                    {t('delete-account')}
                </Button>
            </div>
        </div>
    )
}

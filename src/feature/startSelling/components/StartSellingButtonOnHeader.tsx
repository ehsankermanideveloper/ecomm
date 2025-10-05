import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'
import React from 'react'

export default function StartSellingButtonOnHeader() {
    const t = useTranslations()
    return (
        <Button
            variant={'outline'}
            className="border-primary-600 text-primary-600"
        >
            {t('start-selling')}
        </Button>
    )
}

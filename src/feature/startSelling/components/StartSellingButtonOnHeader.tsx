import { Button } from '@/components/ui/button'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import React from 'react'

export default function StartSellingButtonOnHeader() {
    const t = useTranslations()

    return (
        <Link
            href={{
                pathname: '/landing/seller',
            }}
        >
            <Button
                variant={'outline'}
                className="border-grayscale-200 text-grayscale-950"
            >
                {t('start-selling')}
            </Button>
        </Link>
    )
}

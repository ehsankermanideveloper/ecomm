import { Button } from '@/components/ui/button'
import { Locale } from '@/i18n/routing'
import { Link } from '@/navigation'
import {} from 'next-intl'
import { getTranslations } from 'next-intl/server'
import React from 'react'

export default async function StartSellingButtonOnHeader({
    locale,
}: {
    locale: Locale
}) {
    const t = await getTranslations({ locale })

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

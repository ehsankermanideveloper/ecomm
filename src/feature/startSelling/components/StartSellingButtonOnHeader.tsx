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
                className='inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border bg-transparent h-10 px-4 py-2 border-grayscale-200 text-grayscale-950'
            >
                {t('start-selling')}
            </Link>
    )
}
'use client'
import useLargeScreen from '@/hooks/useLargeScreen'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import { useState } from 'react'
import { type ButtonShowMoreLess } from './type'
import { useTranslations } from 'next-intl'

export default function ButtonShowMoreLess(props: ButtonShowMoreLess) {
    const t = useTranslations()
    const { setter, moreCount, lessCount } = props

    const largeScreen = useLargeScreen()
    const [showMore, setShowMore] = useState(true)

    return (
        <button
            type="button"
            className="mx-auto mt-8 flex h-9 w-32 items-center justify-center gap-1 rounded-lg bg-white text-xs font-semibold text-[#3E5D66] lg:h-14 lg:w-60 lg:text-lg"
            style={{ boxShadow: '0px 4px 40px 0px #10182826' }}
            onClick={() => {
                if (showMore) setter(moreCount)
                else setter(lessCount)
                setShowMore(!showMore)
            }}
        >
            {showMore ? (
                <>
                    {t('showMore')}
                    <ArrowDown2
                        size={largeScreen ? '1.5rem' : '0.875rem'}
                        variant="Outline"
                    />
                </>
            ) : (
                <>
                    {t('showLess')}
                    <ArrowUp2
                        size={largeScreen ? '1.5rem' : '0.875rem'}
                        variant="Outline"
                    />
                </>
            )}
        </button>
    )
}

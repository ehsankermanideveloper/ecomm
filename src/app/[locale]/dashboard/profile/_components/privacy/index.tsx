'use client'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ArrowUp, Send2 } from 'iconsax-react'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import { useTranslations } from 'next-intl'

interface IPrivacy {
    className?: string
}

export const Privacy: FC<IPrivacy> = ({ className }) => {
    const t = useTranslations()
    return (
        <SectionDivider
            title={t('terms-&-conditions')}
            className={cn('grid gap-2 text-primary-600 max-md:bg-white max-md:rounded-2xl max-md:p-4', className)}
        >
            <Link
                href={'/policy'}
                className="flex items-center gap-1"
                target="_blank"
            >
                <span>{t('privacy-policy')}</span>
                <ArrowUp variant="Outline" size={18} className='rotate-45 rtl:-rotate-45' />
            </Link>
            <Link
                href={'/policy'}
                className="flex items-center gap-1"
                target="_blank"
            >
                <span>{t('Terms-of-Use')}</span>
                <ArrowUp variant="Outline" size={18} className='rotate-45 rtl:-rotate-45' />
            </Link>
        </SectionDivider>
    )
}

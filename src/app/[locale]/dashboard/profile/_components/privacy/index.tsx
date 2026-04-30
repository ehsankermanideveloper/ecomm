'use client'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ArrowUp, Send2, Transmit } from 'iconsax-react'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'
import { useTranslations } from 'next-intl'
import useDir from '@/hooks/useDir'

interface IPrivacy {
    className?: string
}

export const Privacy: FC<IPrivacy> = ({ className }) => {
    const t = useTranslations()
    const rtl = useDir()
    return (
        <SectionDivider
            title={t('terms-&-conditions')}
            className={cn(
                'grid gap-2 text-primary-600 max-md:rounded-2xl max-md:bg-white max-md:p-4',
                className
            )}
        >
            <Link
                href={'/policy'}
                className="flex items-center gap-1"
                target="_blank"
            >
                <span>{t('privacy-policy')}</span>
                <Transmit
                    variant="Outline"
                    size={20}
                    className="ltr:scale-x-[-1]"
                />
            </Link>
            <Link
                href={'/policy'}
                className="flex items-center gap-1"
                target="_blank"
            >
                <span>{t('Terms-of-Use')}</span>
                <Transmit
                    variant="Outline"
                    size={20}
                    className="ltr:scale-x-[-1]"
                />
            </Link>
        </SectionDivider>
    )
}

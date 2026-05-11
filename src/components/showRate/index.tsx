import { useTranslations } from 'next-intl'

import Star from '@/components/icons/star'
import { cn } from '@/lib/utils'

type Props = {
    rate: number
    total: number
    className?: string
    sizeStar?: string | number
}

export default function ShowRate({ rate, total, className, sizeStar }: Props) {
    const t = useTranslations()

    return (
        <div className={cn('flex items-center gap-2', className)}>
            <div className="flex items-center gap-1">
                <Star
                    color="#F36C21"
                    stroke="#F2581C"
                    size={sizeStar ?? '1.25rem'}
                    type="outline-2"
                />
                <span className="text-base font-normal text-grayscale-950">
                    {rate}
                </span>
            </div>

            {/* <span className="text-base font-normal text-grayscale-700">
                ({total} {t('review')})
            </span> */}
        </div>
    )
}

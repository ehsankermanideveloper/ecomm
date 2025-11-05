import { FC } from 'react'
import { useTranslations } from 'next-intl'

import { TFaqItem } from '@/types/product'
import { cn } from '@/lib/utils'

interface IProps {
    faq: TFaqItem
    forceBorder?: boolean
}

const FaqItem: FC<IProps> = ({ faq, forceBorder }) => {
    const t = useTranslations()

    return (
        <li
            className={cn(
                'flex flex-col gap-3 border-b border-grayscale-200 pb-4',
                {
                    'last:border-0': !forceBorder,
                }
            )}
        >
            <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-grayscale-700">
                    {faq.questionDate}
                </span>
                <span className="text-sm font-semibold text-grayscale-950">
                    {t('question')}: {faq.question}
                </span>
            </div>

            <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-grayscale-700">
                    {faq.answerDate}
                </span>
                <span className="text-sm font-normal text-grayscale-800">
                    <span className="font-semibold text-grayscale-950">
                        {t('answer')}
                    </span>
                    : {faq.answer}
                </span>
            </div>
        </li>
    )
}

export default FaqItem

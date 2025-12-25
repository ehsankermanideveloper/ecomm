import { FC } from 'react'
import { useTranslations } from 'next-intl'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { Link } from '@/navigation'

const ReturnPolicy: FC = () => {
    const t = useTranslations()

    return (
        <Accordion type="single" collapsible defaultValue="policy">
            <AccordionItem value="policy" className="border-0">
                <AccordionTrigger
                    disabled
                    className="flex w-full items-center justify-between text-base font-bold text-grayscale-950 hover:no-underline md:text-lg"
                    aria-label="policy"
                    hasIcon={false}
                >
                    {t('return-product-policy')}
                </AccordionTrigger>

                <AccordionContent>
                    {/* <span className="block text-sm text-grayscale-800">
                        {t('return-policy-1')}
                    </span>
                    <span className="block text-sm text-grayscale-800">
                        {t('return-policy-2')}
                    </span> */}
                    <span className="block text-sm text-grayscale-800">
                        {t.rich('return-policy-3', {
                            link: (chunks) => (
                                <Link
                                    href={{
                                        pathname: '/policy',
                                        hash: 'return',
                                    }}
                                    className="text-sm text-primary-600 underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {chunks}
                                </Link>
                            ),
                        })}
                    </span>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}

export default ReturnPolicy

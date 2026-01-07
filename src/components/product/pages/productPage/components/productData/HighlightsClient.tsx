'use client'

import { FC, useState } from 'react'
import { useTranslations } from 'next-intl'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { Product } from '@/components/product/type'
import { openHighlightsCount } from '@/const/product'

interface IProps {
    highlights: Product['highlights']
}

const HighlightsClient: FC<IProps> = ({ highlights }) => {
    const t = useTranslations()

    const [isOpen, setIsOpen] = useState<boolean>(false)

    return (
        <Accordion
            type="single"
            collapsible
            onValueChange={(val) => setIsOpen(!!val)}
        >
            <AccordionItem value="highlights" className="border-0">
                <AccordionTrigger
                    disabled
                    hasIcon={highlights?.length > openHighlightsCount}
                    className="text-base font-bold text-grayscale-950 hover:no-underline md:text-lg"
                >
                    {t('highlights')}
                </AccordionTrigger>

                <ul className="list-disc space-y-3 ps-5">
                    {highlights.slice(0, openHighlightsCount).map((item) => (
                        <li
                            key={item}
                            className="text-sm text-grayscale-800 md:text-base"
                        >
                            {item}
                        </li>
                    ))}
                </ul>

                {highlights.length > openHighlightsCount && (
                    <div className="flex flex-col gap-3">
                        <AccordionContent className="text-grayscale-800">
                            <ul className="list-disc space-y-3 ps-5">
                                {highlights
                                    .slice(openHighlightsCount)
                                    .map((item) => (
                                        <li
                                            key={item}
                                            className='md:text-base" text-sm text-grayscale-800'
                                        >
                                            {item}
                                        </li>
                                    ))}
                            </ul>
                        </AccordionContent>

                        <AccordionTrigger
                            hasIcon={false}
                            className="text-sm font-semibold text-primary-600 hover:no-underline md:text-base"
                        >
                            {isOpen ? t('close') : t('view-more-products')}
                        </AccordionTrigger>
                    </div>
                )}
            </AccordionItem>
        </Accordion>
    )
}

export default HighlightsClient
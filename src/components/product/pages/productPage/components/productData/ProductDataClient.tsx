'use client'

import { FC, useState } from 'react'
import { useTranslations } from 'next-intl'

import { FieldsValueProduct, Product } from '@/components/product/type'
import Services from './Services'
import { Separator } from '@/components/ui/separator'
import { openHighlightsCount } from '@/const/product'
import { TFaqItem } from '@/types/product'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import Specifications from './specifications'
import EmbedVideo from './EmbedVideo'
import ReturnPolicy from './ReturnPolicy'

interface IProps {
    productName: string
    highlights: Product['highlights']
    description: Product['description']
    fieldsValue: FieldsValueProduct[]
    faqList: TFaqItem[]
    videoLink?: string
}

const ProductDataClient: FC<IProps> = ({
    productName,
    highlights,
    description,
    fieldsValue,
    faqList,
    videoLink,
}) => {
    const t = useTranslations()
    const [highlightsOpen, setHighlightsOpen] = useState<boolean>(false)
    const [descriptionOpen, setDescriptionOpen] = useState<boolean>(true)

    return (
        <section className="flex flex-col gap-5" aria-labelledby="product-details-heading">
            <Services />
            <Separator />

            <h2
                id="product-details-heading"
                className="text-xl font-bold text-grayscale-950 font-yakanEnNum"
            >
                {t('about-item')} ({productName})
            </h2>

            {highlights && highlights?.length > 0 && (
                <>
                    <Accordion
                        type="single"
                        collapsible
                        onValueChange={(val) => setHighlightsOpen(!!val)}
                    >
                        <AccordionItem value="highlights" className="border-0">
                            <AccordionTrigger
                                disabled
                                hasIcon={
                                    highlights?.length > openHighlightsCount
                                }
                                className="text-base font-bold text-grayscale-950 hover:no-underline md:text-lg"
                            >
                                {t('highlights')}
                            </AccordionTrigger>

                            <ul className="list-disc space-y-3 ps-5">
                                {highlights
                                    .slice(0, openHighlightsCount)
                                    .map((item) => (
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
                                        {highlightsOpen
                                            ? t('close')
                                            : t('view-more-products')}
                                    </AccordionTrigger>
                                </div>
                            )}
                        </AccordionItem>
                    </Accordion>
                    <Separator />
                </>
            )}

            <section aria-labelledby="product-description-heading">
                <Accordion
                    type="single"
                    collapsible
                    defaultValue="description"
                    onValueChange={(val) => setDescriptionOpen(Boolean(val))}
                >
                    <AccordionItem value="description" className="border-0">
                        <AccordionTrigger
                            disabled
                            className="flex w-full items-center justify-between text-base font-bold text-grayscale-950 hover:no-underline md:text-lg"
                            aria-label="description"
                        >
                            <h3 id="product-description-heading">
                                {t('descriptions')}
                            </h3>
                        </AccordionTrigger>

                        <AccordionContent>
                            {description?.html ? (
                                <div
                                    className="whitespace-pre-line text-sm text-grayscale-800 md:text-base"
                                    dangerouslySetInnerHTML={{
                                        __html: description.html,
                                    }}
                                />
                            ) : (
                                <p>{t('not-descriptions')}</p>
                            )}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
            <Separator />

            <Specifications fieldsValue={fieldsValue} />
            <Separator />

            {videoLink && (
                <>
                    <EmbedVideo videoLink={videoLink ?? ''} />
                    <Separator />
                </>
            )}

            <ReturnPolicy />
            <Separator />
        </section>
    )
}

export default ProductDataClient

import { FC, useState } from 'react'
import { useTranslations } from 'next-intl'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { openFaqCount } from '@/const/product'
import { TFaqItem } from '@/types/product'
import FaqItem from './FaqItem'

interface IProps {
    faqList: TFaqItem[]
}

const ProductFaq: FC<IProps> = ({ faqList }) => {
    const t = useTranslations()

    const [accordionValue, setAccordionValue] = useState<string>('')

    const showMoreButton = () => {
        !!accordionValue ? setAccordionValue('') : setAccordionValue('faq')
    }

    return (
        <Accordion
            type="single"
            collapsible
            value={accordionValue}
            onValueChange={(val) => setAccordionValue(val)}
        >
            <AccordionItem value="faq" className="border-0">
                <AccordionTrigger
                    disabled
                    hasIcon={faqList?.length > openFaqCount}
                    className="text-base font-bold text-grayscale-950 hover:no-underline md:text-lg"
                >
                    <h2>{t('faq-title')}</h2>
                </AccordionTrigger>

                {(faqList ?? [])?.length > 0 ? (
                    <ul className="flex w-full flex-col gap-4">
                        {faqList.slice(0, openFaqCount).map((faq) => (
                            <FaqItem
                                key={faq.id}
                                faq={faq}
                                forceBorder={!!accordionValue}
                            />
                        ))}
                    </ul>
                ) : (
                    <p>{t('not-specification')}</p>
                )}

                {faqList?.length > openFaqCount && (
                    <div className="flex flex-col gap-3">
                        <AccordionContent aria-label="Specification">
                            <ul className="flex w-full flex-col gap-4">
                                {faqList
                                    ?.slice(openFaqCount)
                                    ?.map((faq) => (
                                        <FaqItem key={faq.id} faq={faq} />
                                    ))}
                            </ul>
                        </AccordionContent>

                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                            <Button
                                variant="outline"
                                className="border-grayscale-300 bg-base-white text-sm font-semibold text-grayscale-700"
                                onClick={showMoreButton}
                            >
                                {t('view-all-question')} ({faqList.length})
                            </Button>
                            <Button>{t('ask-your-question')}</Button>
                        </div>
                    </div>
                )}
            </AccordionItem>
        </Accordion>
    )
}

export default ProductFaq

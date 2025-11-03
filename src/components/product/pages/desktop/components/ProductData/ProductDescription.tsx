import { FC } from 'react'
import { useTranslations } from 'next-intl'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { Product } from '@/components/product/type'

interface IProps {
    description: Product['description']
}

const ProductDescription: FC<IProps> = ({ description }) => {
    const t = useTranslations()

    return (
        <Accordion type="single" collapsible defaultValue="description">
            <AccordionItem value="description" className="border-0">
                <AccordionTrigger
                    className="text-sm font-bold text-grayscale-950 lg:text-lg"
                    aria-label="description"
                >
                    {t('descriptions')}
                </AccordionTrigger>
                <AccordionContent className="text-grayscale-800">
                    <AccordionContent className="text-grayscale-950">
                        {description?.html ? (
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: `${description?.html}`,
                                }}
                            />
                        ) : (
                            <p>{t('not-descriptions')}</p>
                        )}
                    </AccordionContent>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}

export default ProductDescription

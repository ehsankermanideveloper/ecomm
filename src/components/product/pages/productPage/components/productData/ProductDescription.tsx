import { FC, useState } from 'react'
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
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div>
            <Accordion
                type="single"
                collapsible
                defaultValue="description"
                onValueChange={(val) => setIsOpen(Boolean(val))}
            >
                <AccordionItem value="description" className="border-0">
                    <AccordionTrigger
                        disabled
                        className="flex w-full items-center justify-between text-sm font-bold text-grayscale-950 hover:no-underline lg:text-lg"
                        aria-label="description"
                    >
                        {t('descriptions')}
                    </AccordionTrigger>

                    <AccordionContent>
                        {description?.html ? (
                            <div
                                className="whitespace-pre-line text-grayscale-800"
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
        </div>
    )
}

export default ProductDescription

import { FC, useState } from 'react'
import { useTranslations } from 'next-intl'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { FieldsValueProduct } from '@/components/product/type'
import SpecificationItem from './SpecificationItem'
import { openSpecificationsCount } from '@/const/product'

interface IProps {
    fieldsValue: FieldsValueProduct[]
}

const Specifications: FC<IProps> = ({ fieldsValue }) => {
    const t = useTranslations()

    const [isOpen, setIsOpen] = useState<boolean>(false)

    return (
        <section aria-labelledby="technical-specifications-heading">
        <Accordion
            type="single"
            collapsible
            onValueChange={(val) => setIsOpen(!!val)}
        >
            <AccordionItem value="specifications" className="border-0">
                <AccordionTrigger
                    disabled
                    hasIcon={fieldsValue?.length > openSpecificationsCount}
                    className="text-base font-bold text-grayscale-950 hover:no-underline lg:text-lg"
                >
                    <h3 id="technical-specifications-heading">
                        {t('technical-specifications')}
                    </h3>
                </AccordionTrigger>

                {(fieldsValue ?? [])?.length > 0 ? (
                    <table className="flex w-full flex-col gap-3 text-wrap border-0 [&_tr:nth-child(even)]:bg-transparent">
                        <tbody>
                            {fieldsValue
                                .slice(0, openSpecificationsCount)
                                .map((specification) => (
                                    <SpecificationItem
                                        key={specification.id}
                                        specification={specification}
                                    />
                                ))}
                        </tbody>
                    </table>
                ) : (
                    <p>{t('not-specification')}</p>
                )}

                {fieldsValue?.length > openSpecificationsCount && (
                    <div className="flex flex-col gap-3">
                        <AccordionContent>
                            <table className="flex w-full flex-col gap-3 text-wrap border-0">
                                <tbody>
                                    {fieldsValue
                                        ?.slice(openSpecificationsCount)
                                        ?.map((specification) => (
                                            <SpecificationItem
                                                key={specification.id}
                                                specification={specification}
                                            />
                                        ))}
                                </tbody>
                            </table>
                        </AccordionContent>

                        <AccordionTrigger
                            hasIcon={false}
                            className="text-sm font-semibold text-primary-600 hover:no-underline md:text-base"
                        >
                            {isOpen ? t('close') : t('view-more')}
                        </AccordionTrigger>
                    </div>
                )}
            </AccordionItem>
        </Accordion>
        </section>
    )
}

export default Specifications

'use client'

import { CreateTicket } from '@/components/ticketing'
import useProductData from '@/queries/product/useProductData'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { InfoCircle } from 'iconsax-react'
import 'quill/dist/quill.core.css'
import 'react-quill/dist/quill.snow.css'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../../ui/accordion'
import { useTranslations } from 'next-intl'

export default function AboutProduct() {
    const t = useTranslations()
    const translateProduct = useTranslations('productPage')
    const { product, suggestedInstance } = useProductData()

    return (
        <div>
            <p className="mt-5 border-b pb-5 text-lg font-bold text-black lg:text-[2rem] lg:leading-tight">
                {translateProduct('about-item')}
            </p>

            <Accordion
                type="multiple"
                defaultValue={['item-1', 'item-2']}
                className="w-full"
            >
                <AccordionItem value="item-1">
                    <AccordionTrigger
                        className="text-xs font-bold text-black lg:text-lg"
                        aria-label="Description"
                    >
                        {t('descriptions')}
                    </AccordionTrigger>
                    <AccordionContent className="text-black">
                        {product?.description?.html ? (
                            <div className="editor-output ql-editor">
                                {/* Render the output with the correct Quill styles */}
                                <div
                                    dangerouslySetInnerHTML={{
                                        __html: product?.description?.html,
                                    }}
                                />
                            </div>
                        ) : (
                            <p>{translateProduct('not-descriptions')}</p>
                        )}
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                    <AccordionTrigger className="text-xs font-bold text-black lg:text-lg">
                        {t('specification')}
                    </AccordionTrigger>
                    <AccordionContent aria-label="Specification">
                        {suggestedInstance?.fieldsValue?.length ? (
                            <ul className="grid w-full list-disc grid-cols-2 gap-y-2.5 ps-5">
                                {suggestedInstance?.fieldsValue?.map(
                                    ({ id, field, option }) => (
                                        <li
                                            className="capitalize"
                                            key={`specification-item-${id}`}
                                        >
                                            <span className="font-semibold">
                                                {field?.name}:
                                            </span>
                                            <span className="ms-1">
                                                {option?.name}
                                            </span>
                                        </li>
                                    )
                                )}
                            </ul>
                        ) : (
                            <p>{translateProduct('not-specification')}</p>
                        )}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <CreateTicket
                trigger={
                    <div className="mt-4 flex cursor-pointer items-center gap-1 underline-offset-4 hover:underline lg:hidden">
                        <InfoCircle size="1.125rem" />
                        <span>Report This item</span>
                    </div>
                }
                refType={TicketTypeEnum?.PRODUCT}
                refId={suggestedInstance?.id}
                refSubject={suggestedInstance?.name}
            />
        </div>
    )
}

'use client'

import { CreateTicket } from '@/components/ticketing'
import useProductData from '@/queries/product/useProductData'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { InfoCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import 'quill/dist/quill.core.css'
import 'react-quill/dist/quill.snow.css'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../../ui/accordion'
import { Product } from '../type'

export default function AboutProduct({}:{product:Product,}) {
    const t = useTranslations()
    const translateProduct = useTranslations('productPage')
    const { product, suggestedInstance } = useProductData()

    const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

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
                            <ReactQuill
                                modules={{ toolbar: false }}
                                value={product?.description?.html}
                            />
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
                        <span>{t('Report-This-item')}</span>
                    </div>
                }
                refType={TicketTypeEnum?.PRODUCT}
                refId={suggestedInstance?.id}
                refSubject={suggestedInstance?.name}
            />
        </div>
    )
}

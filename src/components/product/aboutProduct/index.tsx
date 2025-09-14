'use client'
import { CreateTicket } from '@/components/ticketing'
import useProductData from '@/queries/product/useProductData'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { InfoCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'
import 'react-quill/dist/quill.snow.css'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../../ui/accordion'

export default function AboutProduct() {
    const t = useTranslations()
    const translateProduct = useTranslations()
    const { product, suggestedInstance } = useProductData()

    return (
        <div>
            <p className="mt-5 pb-5 text-lg font-bold text-grayscale-950 lg:text-[2rem] lg:leading-tight">
                {translateProduct('about-item')}
            </p>

            <Accordion
                type="multiple"
                defaultValue={['highlights', 'item-1', 'item-2']}
                className="w-full"
            >
                <AccordionItem value="highlights">
                    <AccordionTrigger
                        className="text-xs font-bold text-grayscale-950 lg:text-lg"
                        aria-label="highlights"
                    >
                        {t('highlights')}
                    </AccordionTrigger>
                    <AccordionContent className="text-grayscale-800">
                        {product?.highlights &&
                        product.highlights.length > 0 ? (
                            <ul className="list-disc space-y-3 ps-5">
                                {product.highlights.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        ) : (
                            <p>{translateProduct('not-highlights')}</p>
                        )}
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-1">
                    <AccordionTrigger
                        className="text-xs font-bold text-grayscale-950 lg:text-lg"
                        aria-label="Description"
                    >
                        {t('descriptions')}
                    </AccordionTrigger>
                    <AccordionContent className="text-grayscale-950">
                        {product?.description?.html ? (
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: `${product?.description?.html}`,
                                }}
                            />
                        ) : (
                            <p>{translateProduct('not-descriptions')}</p>
                        )}
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                    <AccordionTrigger className="text-xs font-bold text-grayscale-950 lg:text-lg">
                        {t('specification')}
                    </AccordionTrigger>

                    <AccordionContent aria-label="Specification">
                        {(suggestedInstance?.fieldsValue ?? [])?.length > 0 ? (
                            <ul className="grid w-full list-disc grid-cols-1 gap-y-2.5 text-wrap ps-5 md:grid-cols-2">
                                {suggestedInstance?.fieldsValue?.map(
                                    ({ id, field, type, options }) => (
                                        <li
                                            className="flex flex-row items-start justify-start capitalize"
                                            key={`specification-item-${id}`}
                                        >
                                            <span className="font-semibold">
                                                {field?.name}:
                                            </span>

                                            <span className="ms-1 text-wrap">
                                                {(type === 'select' ||
                                                    type === 'text' ||
                                                    type === 'multi_select') &&
                                                    options
                                                        ?.map(
                                                            (item) =>
                                                                item?.name ??
                                                                item?.value
                                                        )
                                                        .join(', ')}
                                            </span>

                                            {type === 'color' &&
                                                options?.map((item) => (
                                                    <div
                                                        key={item?.name}
                                                        className="h-5 w-5 rounded-full"
                                                        style={{
                                                            backgroundColor:
                                                                item?.value,
                                                        }}
                                                    />
                                                ))}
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
            <Suspense>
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
            </Suspense>
        </div>
    )
}

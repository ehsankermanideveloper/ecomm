'use client'

import useProductData from '@/queries/product/useProductData'
import { InfoCircle } from 'iconsax-react'
import { useEffect, useState } from 'react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../../ui/accordion'
import 'react-quill/dist/quill.snow.css'
import 'quill/dist/quill.core.css'
import { SuggestedInstanceProps } from '../type'
import CreateTicketForm from '@/components/ticketing/TicketsForm/CreateTicketForm'
import { CreateTicket } from '@/components/ticketing'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'

export default function AboutProduct() {
    const { seller, product, suggestedInstance, instances } = useProductData()

    const [features, setFeatures] = useState<SuggestedInstanceProps | null>(
        null
    )

    useEffect(() => {
        if (seller || suggestedInstance) {
            setFeatures(seller ?? suggestedInstance)
        }
    }, [seller, suggestedInstance])

    return (
        <div>
            <p className="mt-5 border-b pb-5 text-lg font-bold text-black lg:text-[2rem] lg:leading-tight">
                About This item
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
                        Description
                    </AccordionTrigger>
                    <AccordionContent className="text-black">
                        {product?.description?.html ? (
                            <div className="editor-output ql-editor">
                                <h3>Editor Output:</h3>
                                {/* Render the output with the correct Quill styles */}
                                <div
                                    dangerouslySetInnerHTML={{
                                        __html: product?.description?.html,
                                    }}
                                />
                            </div>
                        ) : (
                            <p>No description available.</p>
                        )}
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                    <AccordionTrigger className="text-xs font-bold text-black lg:text-lg">
                        Specification
                    </AccordionTrigger>
                    <AccordionContent aria-label="Specification">
                        {features?.fieldsValue?.length ? (
                            <ul className="grid w-full list-disc grid-cols-2 gap-y-2.5 ps-5">
                                {features?.fieldsValue?.map(
                                    ({ id, value, field }) => (
                                        <li
                                            className="capitalize"
                                            key={`specification-item-${id}`}
                                        >
                                            <span className="font-semibold">
                                                {field?.name}:
                                            </span>
                                            <span className="ms-1">
                                                {value}
                                            </span>
                                        </li>
                                    )
                                )}
                            </ul>
                        ) : (
                            <p>No specifications available.</p>
                        )}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <CreateTicket
                trigger={
                    <div className="mt-4 flex cursor-pointer items-center gap-1 lg:hidden">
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

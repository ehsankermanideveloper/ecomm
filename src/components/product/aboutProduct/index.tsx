'use client'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../../ui/accordion'
import { InfoCircle } from 'iconsax-react'
import { type AboutProduct } from './type'
import useProductData from '@/hooks/useProductData'

export default function AboutProduct() {
    const { seller, product, suggestedInstance } = useProductData()

    const features = seller ?? suggestedInstance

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
                        <div
                            dangerouslySetInnerHTML={{
                                __html: product?.description?.html,
                            }}
                        />
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                    <AccordionTrigger className="text-xs font-bold text-black lg:text-lg">
                        Specification
                    </AccordionTrigger>
                    <AccordionContent aria-label="Specification">
                        <ul className="grid w-full list-disc grid-cols-2 gap-y-2.5 ps-5">
                            {features?.fieldsValue?.map(
                                ({ id, value, field }) => (
                                    <li
                                        className="capitalize"
                                        key={`specification-item-${id}`}
                                    >
                                        <span className="font-semibold">
                                            {field.name}:
                                        </span>
                                        <span className="ms-1">{value}</span>
                                    </li>
                                )
                            )}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <div className="mt-4 flex items-center gap-1 lg:hidden">
                <InfoCircle size={18} />
                <span>Report This item</span>
            </div>
        </div>
    )
}

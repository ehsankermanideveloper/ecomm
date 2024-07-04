import React from 'react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../ui/accordion'

const dataSpecification = [
    { name: 'length', value: 'short' },
    {
        name: 'Product code',
        value: 'IQ4497',
    },
    {
        name: 'Sleeve Length',
        value: 'Short sleeve',
    },
    {
        name: 'Concept',
        value: 'EVERYDAY FASHION',
    },
    { name: 'Fit', value: 'Loose fit' },
    {
        name: 'Description',
        value: 'Black, Solid-color',
    },
    { name: 'Imported', value: 'Yes' },
    { name: 'Material', value: 'Jersey' },
]

export default function AboutProduct() {
    return (
        <>
            <p className="mt-10 border-b pb-5 text-[2rem] font-bold leading-tight text-black">
                About This item
            </p>

            <Accordion
                type="multiple"
                defaultValue={['item-1', 'item-2']}
                className="w-full"
            >
                <AccordionItem value="item-1">
                    <AccordionTrigger className="text-lg font-bold text-black">
                        Description
                    </AccordionTrigger>
                    <AccordionContent className="text-black">
                        <p>New Arrival</p>
                        <p>
                            Loose-fit romper in textured jersey. Collar, buttons
                            at front, and patch chest pockets. Gently dropped
                            shoulders, elbow-length sleeves, and an elasticized
                            seam at waist with removable tie belt.
                        </p>
                        <p>Article number:1236278001</p>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                    <AccordionTrigger className="text-lg font-bold text-black">
                        Specification
                    </AccordionTrigger>
                    <AccordionContent>
                        <ul className="grid w-full list-disc grid-cols-2 gap-y-2.5 ps-5">
                            {dataSpecification.map((item, index) => (
                                <li
                                    className="capitalize"
                                    key={`specification-item-${index}`}
                                >
                                    <span className="font-semibold">
                                        {item.name}:
                                    </span>
                                    <span>{item.value}</span>
                                </li>
                            ))}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </>
    )
}

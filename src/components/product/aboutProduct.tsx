import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../ui/accordion'
import { InfoCircle } from 'iconsax-react'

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

type Props = {
    result?: any
}

export default function AboutProduct({ result }: Props) {
    return (
        <>
            <p className="mt-5 border-b pb-5 text-lg font-bold text-black lg:text-[2rem] lg:leading-tight">
                About This item
            </p>

            <Accordion
                type="multiple"
                defaultValue={['item-1', 'item-2']}
                className="w-full"
            >
                <AccordionItem value="item-1">
                    <AccordionTrigger className="text-xs font-bold text-black lg:text-lg">
                        Description
                    </AccordionTrigger>
                    <AccordionContent className="text-black">
                        <div
                            dangerouslySetInnerHTML={{
                                __html: result?.product?.description?.html,
                            }}
                        />
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                    <AccordionTrigger className="text-xs font-bold text-black lg:text-lg">
                        Specification
                    </AccordionTrigger>
                    <AccordionContent>
                        <ul className="grid w-full list-disc grid-cols-2 gap-y-2.5 ps-5">
                            {result?.suggestedInstance?.fieldsValue.map(
                                (item: any, index: number) => (
                                    <li
                                        className="capitalize"
                                        key={`specification-item-${index}`}
                                    >
                                        <span className="font-semibold">
                                            {item.field.name}:
                                        </span>
                                        <span className="ms-1">
                                            {item.value}
                                        </span>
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
        </>
    )
}

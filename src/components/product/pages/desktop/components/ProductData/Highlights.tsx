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
    highlights: Product['highlights']
}

const Highlights: FC<IProps> = ({ highlights }) => {
    const t = useTranslations()

    return (
        <Accordion type="single" collapsible defaultValue="highlights">
            <AccordionItem value="highlights" className="border-0">
                <AccordionTrigger
                    className="text-sm font-bold text-grayscale-950 lg:text-lg"
                    aria-label="highlights"
                >
                    {t('highlights')}
                </AccordionTrigger>
                <AccordionContent className="text-grayscale-800">
                    <ul className="list-disc space-y-3 ps-5">
                        {highlights.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}

export default Highlights

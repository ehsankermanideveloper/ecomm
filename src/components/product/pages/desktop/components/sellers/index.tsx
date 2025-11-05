import { FC, useState } from 'react'
import { useTranslations } from 'next-intl'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import SellerItem from './SellerItem'
import { openSellersCount } from '@/const/product'
import useProductData from '@/queries/product/useProductData'

const Sellers: FC = () => {
    const t = useTranslations()
    const { sellers } = useProductData()

    const [isOpen, setIsOpen] = useState<boolean>(false)

    return (
        <Accordion
            type="single"
            collapsible
            onValueChange={(val) => setIsOpen(!!val)}
        >
            <AccordionItem value="sellers" className="border-0">
                <span className="text-sm font-bold text-grayscale-950 lg:text-2xl">
                    {t('seller-list-title')}
                </span>

                <ul className="flex w-full flex-col gap-4">
                    {sellers.slice(0, openSellersCount).map((seller) => (
                        <SellerItem key={seller.id} seller={seller} />
                    ))}
                </ul>

                {sellers?.length > openSellersCount && (
                    <div className="flex flex-col gap-4">
                        <AccordionContent aria-label="sellers">
                            <ul className="flex w-full flex-col gap-4">
                                {sellers
                                    ?.slice(openSellersCount)
                                    ?.map((seller) => (
                                        <SellerItem
                                            key={seller.id}
                                            seller={seller}
                                        />
                                    ))}
                            </ul>
                        </AccordionContent>

                        <AccordionTrigger className="mx-auto flex-none gap-2 text-base font-semibold text-primary-600 hover:no-underline">
                            {t('view-more-sellers')}
                        </AccordionTrigger>
                    </div>
                )}
            </AccordionItem>
        </Accordion>
    )
}

export default Sellers

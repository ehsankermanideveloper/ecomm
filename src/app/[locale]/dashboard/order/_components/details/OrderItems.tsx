import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { ResultOrder } from '@/queries/order/type'
import { useTranslations } from 'next-intl'
import { OrderItemsCard } from '../desktop'

interface OrderItemsProps {
    items: ResultOrder['items']
    orderStatusType?: number
}

const OrderItems = ({ items, orderStatusType }: OrderItemsProps) => {
    const t = useTranslations()

    // Show actions only for delivered (6)
    const showActions = orderStatusType === 6

    return (
        <Accordion type="single" collapsible defaultValue="order-items">
            <AccordionItem value="order-items" className="border-none">
                <AccordionTrigger className="no-underline hover:no-underline">
                    <div className="text-lg font-semibold">
                        <span>{t('order-items')}</span>
                        <span> ({items?.length ?? 0})</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <OrderItemsCard
                        isVertical
                        items={items}
                        showActions={showActions}
                    />
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}

export default OrderItems

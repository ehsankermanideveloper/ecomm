import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { Truck } from 'iconsax-react'
import { Skeleton } from '@/components/ui/skeleton'

import useShipmentMethod from '@/queries/shipment/useShipmentMethod'
import { cn } from '@/lib/utils'

interface IProps {
    productInstanceId?: string
}

const DeliverySection: FC<IProps> = ({ productInstanceId }) => {
    const t = useTranslations()

    const { data: shipmentData, isFetching: shipmentFetching } =
        useShipmentMethod(productInstanceId)

    const activeShipments =
        shipmentData?.result?.filter((item) => item.active) || []
    const shipmentLength = activeShipments.length

    return (
        <section className="flex flex-col gap-3">
            <span className="text-base font-semibold text-grayscale-700">
                {t('delivery-types')}
            </span>

            {shipmentFetching ? (
                <ul className="grid grid-cols-3 gap-4">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <li
                            key={index}
                            className="col-span-1 flex flex-col items-center gap-3 rounded-xl border border-grayscale-200 bg-base-white p-4 text-grayscale-950"
                        >
                            <Skeleton className="h-6 w-6" />
                            <Skeleton className="h-4 w-20" />
                        </li>
                    ))}
                </ul>
            ) : (
                <ul className="grid grid-cols-12 gap-4">
                    {activeShipments.map((shipment) => (
                        <li
                            key={shipment.id}
                            className={cn(
                                'col-span-4 flex flex-col items-center gap-3 rounded-xl border border-grayscale-200 bg-base-white p-4 text-grayscale-950',
                                {
                                    'col-span-12': shipmentLength === 1,
                                    'col-span-6': shipmentLength === 2,
                                }
                            )}
                        >
                            <Truck size="24" />
                            <span className="text-xs font-semibold md:text-sm">
                                {shipment.title}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default DeliverySection

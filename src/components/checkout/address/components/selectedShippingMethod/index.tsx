'use client'
import { cn } from '@/lib/utils'
import { selectCart } from '@/redux/cart/cartSlice'
import { Box } from 'iconsax-react'
import type { FC } from 'react'
import { useSelector } from 'react-redux'

interface SelectedShippingMethodProps {}

const SelectedShippingMethod: FC<SelectedShippingMethodProps> = ({}) => {
    const cartData = useSelector(selectCart)
    const cart = cartData?.cart
    const selectedShipmentMethod = cart?.availableShipmentMethods?.filter(
        (item: any) => item?.id === cart?.shipmentMethodId
    )?.[0]

    if (cart?.address)
        return (
            <div className="grid grid-cols-12 rounded-2xl border-[2px] border-l-grayscale-200 p-4">
                <div className="col-span-2 flex h-fit w-fit flex-row items-start justify-start rounded-full bg-primary-50 p-2 lg:col-span-1">
                    <Box
                        size="2.3rem"
                        variant="Outline"
                        className="rounded-full bg-primary-100 p-1 text-primary-500"
                    />
                </div>

                {selectedShipmentMethod && (
                    <section className="col-span-10 flex flex-col items-start justify-start gap-1 lg:col-span-11">
                        <span className="flex flex-col items-start justify-start text-sm font-medium text-grayscale-950">
                            <span>{selectedShipmentMethod?.title}</span>
                            <span
                                className={cn(
                                    'text-sm font-normal',
                                    selectedShipmentMethod?.active &&
                                        'text-[#4B737E]'
                                )}
                            >
                                {selectedShipmentMethod?.description}
                            </span>
                        </span>
                    </section>
                )}
            </div>
        )
    return null
}
export default SelectedShippingMethod

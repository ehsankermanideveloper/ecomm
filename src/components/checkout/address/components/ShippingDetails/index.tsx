import type { FC } from 'react'

interface ShippingDetailsProps {}

const ShippingDetails: FC<ShippingDetailsProps> = ({}) => {
    return (
        <div className="flex flex-col items-start justify-start">
            <span className="text-base font-semibold text-[#3e5d66]">
                Shipping at Monday 12/3{' '}
            </span>
            <span className="text-xs font-normal text-[#4b737e]">
                Price Estimate: $4.99{' '}
            </span>
        </div>
    )
}
export default ShippingDetails

import { ArrowLeft3, Location } from 'iconsax-react'
import { AddressOrder } from '@/queries/order/type'
import { useTranslations } from 'next-intl'

interface DistanceProps {
    source?: AddressOrder
    destination?: AddressOrder
}

/**
 * Distance - Displays delivery route information
 *
 * @param source - Source address information (origin)
 * @param destination - Destination address information (delivery address)
 */
const Distance = ({ source, destination }: DistanceProps) => {
    const t = useTranslations()

    // Format address for display
    const formatAddress = (address?: AddressOrder) => {
        if (!address) return t('order-unknown-address')

        const parts = [
            // address.name,
            address.city?.name,
            // address.state?.name,
            address.country?.name,
        ].filter(Boolean)

        return parts.join('، ')
    }

    return (
        <div className="flex w-full max-w-[500px] items-center gap-3">
            <div className="flex items-center gap-1 rounded-md bg-grayscale-50 p-1">
                <Location className="text-grayscale-700" size={16} />
                <span className="text-nowrap text-xs text-grayscale-700">
                    {formatAddress(source)}
                </span>
            </div>
            <div className="flex w-full items-center">
                <span className="mb-[1px] h-[5px] w-[5px] rounded-[50%] bg-grayscale-950"></span>
                <span className="w-full border-b-2 border-dotted border-grayscale-700"></span>
                <ArrowLeft3
                    className="text-grayscale-950"
                    variant="Bold"
                    size={12}
                />
            </div>
            <div className="flex items-center gap-1 rounded-md bg-grayscale-50 p-1">
                <Location className="text-grayscale-700" size={16} />
                <span className="text-nowrap text-xs text-grayscale-700">
                    {formatAddress(destination)}
                </span>
            </div>
        </div>
    )
}

export default Distance

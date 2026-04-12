import MapPreviewMarkerResponsive from '@/components/map/MapPreviewMarkerResponsive'
import type { AddressOrder } from '@/queries/order/type'
import { Map, User, Location, Sms } from 'iconsax-react'
import { Phone } from 'lucide-react'
import { useTranslations } from 'next-intl'

interface DeliveryAddressProps {
    customerName: string
    address: string
    phone: string
    email: string
    onMapClick: () => void
    addressData?: AddressOrder
}

const DeliveryAddress = ({
    customerName,
    address,
    phone,
    email,
    onMapClick,
    addressData,
}: DeliveryAddressProps) => {
    const t = useTranslations()

    return (
        <div className="flex flex-col gap-3 rounded-lg border border-grayscale-200 px-2 py-3">
            <h3 className="mb-2 text-lg font-bold text-grayscale-950">
                {t('order-delivery-address')}
            </h3>
            <div className="flex items-center gap-2">
                <User className="text-grayscale-700" size={16} />
                <span className="text-sm text-grayscale-700">
                    {customerName}
                </span>
            </div>
            <div className="flex items-center gap-2">
                <Location className="text-grayscale-700" size={20} />
                <p className="text-sm text-grayscale-700">{address}</p>
            </div>
            {addressData?.location ? (
                <MapPreviewMarkerResponsive
                    addressName={t('order-address-pin-on-map')}
                    className="h-[unset] !justify-start"
                    location={{
                        latitude: addressData.location.latitude,
                        longitude: addressData.location.longitude,
                    }}
                    address={address}
                />
            ) : (
                <div
                    className="h-none flex cursor-pointer !justify-start gap-2"
                    onClick={onMapClick}
                >
                    <Map className="text-primary-600" size={16} />
                    <span className="text-sm text-primary-600 underline">
                        {t('order-address-pin-on-map')}
                    </span>
                </div>
            )}
            <div className="flex items-center gap-2">
                <Phone className="text-grayscale-700" size={16} />
                <span
                    className="text-sm text-grayscale-700"
                    style={{ direction: 'ltr' }}
                >
                    {phone}
                </span>
            </div>
            {email && (
                <div className="flex items-center gap-2">
                    <Sms className="text-grayscale-700" size={16} />
                    <span className="text-sm text-grayscale-700">{email}</span>
                </div>
            )}
        </div>
    )
}

export default DeliveryAddress

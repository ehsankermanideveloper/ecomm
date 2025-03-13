'use client'

import Image from '@/components/image'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import { useState, FC } from 'react'
import marker from '@/icons/marker.svg'
import OptionButton from '@/components/optionButton'
import { CallCalling, Location, Map, More, User } from 'iconsax-react'

const googleApiKey = process.env.NEXT_PUBLIC_GOOGLE_API_MAP

interface ChooseAnAddressProps {
    onSelectAddress?: (addressId: string) => void
    addressId?: string
    addresses?: AddressType[]
    handleClose?: () => void
}

const ChooseAnAddress: FC<ChooseAnAddressProps> = ({
    handleClose,
    onSelectAddress,
    addressId,
}) => {
    const dir = useDir()
    const { partialAddInfo } = useCartActions()
    const { addresses: addressList } = useAddresses()
    const addresses = addressList?.result ?? []
    const [selected, setSelected] = useState<string | undefined>(addressId)

    const handleSelectAddress = (addressId: string) => {
        onSelectAddress?.(addressId)
        setSelected(addressId)
        partialAddInfo({ addressId })
        handleClose?.()
    }

    return (
        <RadioGroup
            value={selected}
            className="flex flex-col gap-3"
            onValueChange={handleSelectAddress}
            dir={dir}
        >
            {addresses.map(
                ({
                    id,
                    postalAddress,
                    name,
                    location,
                    phone,
                    city,
                    country,
                    postalCode,
                }) => (
                    <div
                        key={id}
                        onClick={() => handleSelectAddress(id)}
                        className="flex cursor-pointer flex-row gap-3"
                    >
                        <RadioGroupItem value={id} id={id} className="mt-5" />
                        <div className="flex w-full flex-col gap-5 rounded-2xl border border-[#D3E0E4] p-4">
                            {selected === id && (
                                <div className="flex items-center justify-between font-semibold text-grayscale-950">
                                    <p></p>
                                    {selected === id && (
                                        <OptionButton
                                            options={[
                                                { title: '', action() {} },
                                            ]}
                                            button={
                                                <More
                                                    className="rotate-90"
                                                    size={22}
                                                    color="#2f3237"
                                                />
                                            }
                                        />
                                    )}
                                </div>
                            )}
                            <div
                                className={cn(
                                    'flex flex-1 transform items-start gap-3'
                                )}
                            >
                                <Image
                                    src={`https://maps.googleapis.com/maps/api/staticmap?center=${location?.latitude},${location?.longitude}&zoom=15&size=150x150&maptype=roadmap&key=${googleApiKey}&markers=icon:${marker}%7C${location?.latitude},${location?.longitude}`}
                                    alt=""
                                    width={78}
                                    height={78}
                                    className={cn(
                                        'aspect-square transform rounded-lg',
                                        selected === id ? 'w-32' : 'w-20'
                                    )}
                                />

                                <div className="flex flex-col gap-1 text-grayscale-950">
                                    <p className={cn('font-bold')}>
                                        {postalAddress}
                                    </p>{' '}
                                    <div className={cn('flex gap-1 text-sm')}>
                                        <Location size={16} variant="Outline" />
                                        <p>
                                            {`${city?.name}, ${country?.name} ${postalCode}`}
                                        </p>
                                    </div>
                                    {selected === id && (
                                        <>
                                            <p
                                                className={cn(
                                                    'flex gap-1 text-sm font-normal'
                                                )}
                                            >
                                                <User
                                                    size={16}
                                                    variant="Outline"
                                                />{' '}
                                                {name}
                                            </p>
                                            <p
                                                className={cn(
                                                    'flex gap-1 text-sm font-normal'
                                                )}
                                            >
                                                <CallCalling
                                                    size={16}
                                                    variant="Outline"
                                                />
                                                {phone}
                                            </p>
                                        </>
                                    )}
                                    <div className="flex items-center gap-1 text-sm font-semibold text-primary-600">
                                        <Map size={16} />
                                        <p className="underline">
                                            {location?.address?.address ?? ''}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            {selected === id && (
                                <>
                                    <hr />
                                    <div className="space-y-1 text-sm font-medium text-grayscale-950">
                                        <p>Delivery instructions:</p>
                                        <p className="text-grayscale-700">
                                            Please ensure the package is placed
                                            in a safe location out of sight from
                                            the street.
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                )
            )}
        </RadioGroup>
    )
}

export default ChooseAnAddress

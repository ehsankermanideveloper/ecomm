'use client'

import Image from '@/components/image'
import Modal2 from '@/components/modals/modal2'
import OptionButton from '@/components/optionButton'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import marker from '@/icons/marker.svg'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import {
    CallCalling,
    Edit2,
    Location,
    LocationAdd,
    Map,
    More,
    Trash,
    User,
} from 'iconsax-react'
import { FC, useState } from 'react'
import AddNewAddressModal from '../AddNewAddressModal'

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
    addresses,
}) => {
    const dir = useDir()
    const [isAddressId, setIsAddressId] = useState<string | undefined>()
    const [address, setAddress] = useState<AddressType>()

    const { deleteAddress, refetch } = useAddresses()

    const { partialAddInfo, refetch: refetchCart } = useCartActions()
    const [selected, setSelected] = useState<string | undefined>(addressId)

    const handleSelectAddress = (addressId: string) => {
        onSelectAddress?.(addressId)
        setSelected(addressId)
        partialAddInfo({ addressId })
        handleClose?.()
    }

    return (
        <>
            <Modal2
                open={isAddressId ? true : false}
                trigger=""
                modalName={
                    <div className="relative flex flex-col">
                        <div className="-mt-2 mb-2 flex aspect-square w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                            <div className="flex aspect-square w-9 items-center justify-center rounded-full bg-primary-100">
                                <LocationAdd size={20} />
                            </div>
                        </div>
                        <div>
                            <p className="text-lg font-semibold">
                                Update New Address
                            </p>
                            <p className="text-sm font-medium text-grayscale-700">
                                Add your new address here.
                            </p>
                        </div>
                    </div>
                }
                onClose={() => {
                    setIsAddressId(undefined)
                    refetchCart()
                }}
                component={
                    <>
                        <AddNewAddressModal
                            address={address}
                            onClose={() => {
                                setIsAddressId(undefined)
                                refetchCart()
                            }}
                        />
                    </>
                }
                className="h-auto max-w-[40rem]"
            />

            <RadioGroup
                value={selected}
                className="flex flex-col gap-3"
                onValueChange={handleSelectAddress}
                dir={dir}
            >
                {addresses?.map((address) => {
                    const {
                        id,
                        postalAddress,
                        name,
                        location,
                        phone,
                        city,
                        country,
                        postalCode,
                        additionalForAddress,
                        isDefault,
                        deliveryDescription,
                        label,
                    } = address

                    return (
                        <div
                            key={id}
                            onClick={() => handleSelectAddress(id)}
                            className="flex cursor-pointer flex-row gap-3"
                        >
                            <RadioGroupItem
                                value={id}
                                id={id}
                                className="mt-5"
                            />
                            <div className="flex w-full flex-col gap-5 rounded-2xl border border-[#D3E0E4] p-4">
                                <div className="flex items-center justify-between font-semibold text-grayscale-950">
                                    <p className="flex items-center gap-1 truncate font-semibold">
                                        {label}
                                        {isDefault && (
                                            <span className="rounded-2xl bg-success-50 px-2 py-0.5 text-xs font-medium text-success-700">
                                                Default
                                            </span>
                                        )}
                                    </p>
                                    {selected === id && (
                                        <OptionButton
                                            options={[
                                                {
                                                    title: (
                                                        <p className="flex items-center gap-1">
                                                            <Edit2 size={18} />
                                                            Edit Address
                                                        </p>
                                                    ),
                                                    action() {
                                                        setIsAddressId(id)
                                                        setAddress(address)
                                                    },
                                                },
                                                {
                                                    title: (
                                                        <p className="flex items-center gap-1 text-error-600">
                                                            <Trash size={18} />
                                                            Delete Address
                                                        </p>
                                                    ),
                                                    action() {
                                                        deleteAddress.mutateAsync(
                                                            id,
                                                            {
                                                                onSuccess() {
                                                                    refetchCart()
                                                                },
                                                            }
                                                        )
                                                    },
                                                },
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
                                            {additionalForAddress}
                                        </p>
                                        <div
                                            className={cn('flex gap-1 text-sm')}
                                        >
                                            <Location
                                                size={16}
                                                variant="Outline"
                                            />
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
                                                    />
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
                                                {postalAddress ?? ''}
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
                                                {deliveryDescription}
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    )
                })}
            </RadioGroup>
        </>
    )
}

export default ChooseAnAddress

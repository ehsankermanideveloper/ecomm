'use client'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import { useState, FC } from 'react'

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
                ({ id, postalAddress, additionalForAddress, name }) => (
                    <div
                        key={id}
                        onClick={() => handleSelectAddress(id)}
                        className="flex cursor-pointer flex-row gap-3"
                    >
                        <RadioGroupItem value={id} id={id} className="mt-5" />
                        <div
                            className={cn(
                                'flex flex-1 flex-col gap-1 rounded-2xl border border-[#D3E0E4] p-4 transition',
                                selected === id &&
                                    'border-2 border-primary-600 text-primary-600'
                            )}
                        >
                            <span
                                className={cn(
                                    'text-sm font-medium text-[#0c1011]',
                                    selected === id && 'text-[#2B59C3]'
                                )}
                            >
                                {`${postalAddress}, ${additionalForAddress}`}
                            </span>
                            <span
                                className={cn(
                                    'text-sm font-normal text-[#4B737E]',
                                    selected === id && 'text-[#2B59C3]'
                                )}
                            >
                                {name}
                            </span>
                        </div>
                    </div>
                )
            )}
        </RadioGroup>
    )
}

export default ChooseAnAddress

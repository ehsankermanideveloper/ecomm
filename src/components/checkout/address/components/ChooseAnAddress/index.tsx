'use client'
import PageTitle from '@/components/checkout/pageTitle'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import { useEffect, useState, type FC } from 'react'

interface ChooseAnAddressProps {
    onSelectAddress?: (addressId: string) => void
    addresses?: AddressType[]
    handleClose?: () => void
}

const ChooseAnAddress: FC<ChooseAnAddressProps> = ({ handleClose }) => {
    const dir = useDir()
    const { partialAddInfo } = useCartActions()
    const { addresses: addressList } = useAddresses()
    const [selected, setSelected] = useState<string>()
    const addresses = addressList?.result ?? []

    const handleSelectAddress = async (addressId: string) => {
        setSelected(addressId)
        await partialAddInfo({ addressId })
        handleClose?.()
    }

    return (
        <div className="p-6">
            <RadioGroup
                value={selected}
                className="flex flex-col justify-start gap-3"
                onValueChange={(e) => handleSelectAddress(e)}
                dir={dir}
            >
                {addresses &&
                    addresses?.map((address) => (
                        <div
                            onClick={() => handleSelectAddress(address?.id)}
                            key={address?.id}
                            className={cn(
                                'flex flex-row justify-start gap-3 rounded-2xl border-[0.0625rem] border-[#D3E0E4] p-4',
                                selected === address?.id &&
                                    'border-[0.125rem] border-[#2a4ba3] text-[#2A4BA3]'
                            )}
                        >
                            <RadioGroupItem
                                value={address?.id}
                                id={address?.id}
                            />
                            <div className="flex flex-col justify-start gap-1">
                                <span
                                    className={cn(
                                        'flex flex-row justify-start gap-2 text-sm font-medium text-[#3E5D66]',
                                        selected === address?.id &&
                                            'text-[#2B59C3]'
                                    )}
                                >
                                    {` ${address?.postalAddress} ,
                                    ${address?.additionalForAddress}`}
                                </span>
                                <span
                                    className={cn(
                                        'text-sm font-normal text-[#4B737E]',
                                        selected === address.id &&
                                            'text-[#2B59C3]'
                                    )}
                                >
                                    {address?.name}
                                </span>
                                {/* <span
                                    className={cn(
                                        'text-sm font-semibold text-[#2B59C3]'
                                    )}
                                >
                                    Edit Address
                                </span> */}
                            </div>
                        </div>
                    ))}
            </RadioGroup>
        </div>
    )
}
export default ChooseAnAddress

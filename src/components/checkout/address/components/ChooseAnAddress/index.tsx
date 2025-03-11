'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import { useState, type FC } from 'react'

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
                        className={cn('flex flex-row justify-start gap-3')}
                    >
                        <RadioGroupItem
                            value={address?.id}
                            id={address?.id}
                            className="mt-5"
                        />
                        <div
                            className={cn(
                                'flex flex-1 flex-col justify-start gap-1 rounded-2xl border-[0.0625rem] border-[#D3E0E4] p-4',
                                selected === address?.id &&
                                    'border-2 border-primary-600 text-primary-600'
                            )}
                        >
                            <span
                                className={cn(
                                    'flex flex-row justify-start gap-2 text-sm font-medium text-[#0c1011]',
                                    selected === address?.id && 'text-[#2B59C3]'
                                )}
                            >
                                {` ${address?.postalAddress} ,
                                    ${address?.additionalForAddress}`}
                            </span>
                            <span
                                className={cn(
                                    'text-sm font-normal text-[#4B737E]',
                                    selected === address.id && 'text-[#2B59C3]'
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
    )
}
export default ChooseAnAddress

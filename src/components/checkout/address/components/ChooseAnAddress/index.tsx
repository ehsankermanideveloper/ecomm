'use client'
import PageTitle from '@/components/checkout/pageTitle'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useAddresses } from '@/queries/addresses/addresses'
import { useState, type FC } from 'react'

interface ChooseAnAddressProps {}

const ChooseAnAddress: FC<ChooseAnAddressProps> = ({}) => {
    const { getAddresses } = useAddresses()

    const addresses1=getAddresses?.data?.pages?.[0]?.result

    const [selected, setSelected] = useState<string>('121234')
    const addresses = [
        {
            id: '121234',
            address:
                'Dubai, United Arab Emirates, Sheikh Sabah Al-Ahmad Al-Jaber Street 4C',
            customerName: 'Mis. Maria Jacson ',
        },
        {
            id: '1231235',
            address:
                'Saray Mahallesi, Saray Cd. No:98, 27600 Çarşamba/Samsun, Turkey',
            customerName: 'Mr. Muhammad Ozdemir',
        },
        {
            id: '1231236',
            address:
                'Cumhuriyet Mahallesi, Atatürk Cd. No:7, 34450 Büyükçekmece/İstanbul, Turkey',
            customerName: 'Mis. Malekeh Yildirim',
        },
        {
            id: '1231237',
            address:
                'The Shard, 32 London Bridge St, London SE1 9SG, United Kingdom',
            customerName: 'Mis. Malekeh Yildirim',
        },
    ]

    return (
        <div className="p-6">
            <PageTitle title="Choose an Address" />

            <RadioGroup
                value={selected}
                className="flex flex-col justify-start gap-3"
                onValueChange={(e) => setSelected(e)}
            >
                {addresses&&addresses.map((address) => (
                    <div
                        onClick={() => setSelected(address.id)}
                        key={address.id}
                        className={cn(
                            'flex flex-row justify-start gap-3 rounded-2xl border-[1px] border-[#D3E0E4] p-4',
                            selected === address.id &&
                                'border-[2px] border-[#2a4ba3] text-[#2A4BA3]'
                        )}
                    >
                        <RadioGroupItem value={address.id} id={address.id} />
                        <div className="flex flex-col justify-start gap-1">
                            <span
                                className={cn(
                                    'flex flex-row justify-start gap-2 text-sm font-medium text-[#3E5D66]',
                                    selected === address.id && 'text-[#2B59C3]'
                                )}
                            >
                                {address.address}
                            </span>
                            <span
                                className={cn(
                                    'text-sm font-normal text-[#4B737E]',
                                    selected === address.id && 'text-[#2B59C3]'
                                )}
                            >
                                {address.customerName}
                            </span>
                            <span
                                className={cn(
                                    'text-sm font-semibold text-[#2B59C3]'
                                )}
                            >
                                Edit Address
                            </span>
                        </div>
                    </div>
                ))}
            </RadioGroup>
        </div>
    )
}
export default ChooseAnAddress

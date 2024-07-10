'use client'
import PageTitle from '@/components/checkout/pageTitle'
import { useState, type FC } from 'react'

interface AddressDetailsProps {}

const AddressDetails: FC<AddressDetailsProps> = ({}) => {
    const [selected, setSelected] = useState<string>('')
   

    return (
        <div className="p-6">
            <PageTitle title="Address Details" />

            
        </div>
    )
}
export default AddressDetails

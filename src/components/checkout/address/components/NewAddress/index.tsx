'use client'
import PageTitle from '@/components/checkout/pageTitle'
import { useState, type FC } from 'react'

interface NewAddressProps {}

const NewAddress: FC<NewAddressProps> = ({}) => {
    const [selected, setSelected] = useState<string>('')
   

    return (
        <div className="p-6">
            <PageTitle title="New Address" />

            
        </div>
    )
}
export default NewAddress

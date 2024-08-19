import { useState, type FC } from 'react'
import NewAddressForm from './newAddressForm'
import SelectLocation from './SelectLocation'
import { Location } from '@/queries/addresses/addresses'

interface NewAddressProps {}

const NewAddress: FC<NewAddressProps> = ({}) => {
    const [location, setLocation] = useState<Location & { address: string }>(
        null
    )
    const handleSelectLocation = ({
        address,
        location,
    }: {
        location: Location
        address: string
    }) => {
        setLocation({ ...location, address })
    }

console.log(location)

    if (location) return <NewAddressForm postalAddress={location?.address} location={location} />
    return (
        <SelectLocation
            onSelectLocation={(location) => handleSelectLocation(location)}
        />
    )
}
export default NewAddress

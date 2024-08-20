import { useState, type FC } from 'react'
import NewAddressForm from './newAddressForm'
import SelectLocation from './SelectLocation'
import { Location } from '@/queries/addresses/addresses'

interface NewAddressProps {
    handleClose: () => void
}

const NewAddress: FC<NewAddressProps> = ({ handleClose }) => {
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

    if (location)
        return (
            <NewAddressForm
                postalAddress={location?.address}
                location={location}
                onClose={handleClose}
            />
        )
    return (
        <SelectLocation
            onSelectLocation={(location) => handleSelectLocation(location)}
        />
    )
}
export default NewAddress

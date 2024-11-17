import {
    EditAddress,
    GetAddressWithLocationType,
    Location,
} from '@/queries/addresses/addresses'
import { useEffect, useState, type FC } from 'react'
import NewAddressForm from './newAddressForm'
import SelectLocation from './SelectLocation'

interface NewAddressProps {
    handleClose: () => void
    address?: EditAddress
}

const NewAddress: FC<NewAddressProps> = ({ handleClose, address }) => {
    const [selectedLocation, setSelectedLocation] = useState<boolean>(false)
    const [location, setLocation] = useState<any>()

    const handleSelectLocation = ({
        address,
        location,
    }: {
        location: GetAddressWithLocationType
        address: string
    }) => {
        setLocation({ ...location, address })
        setSelectedLocation(true)
    }

    if (selectedLocation)
        return (
            <NewAddressForm
                postalAddress={location}
                location={location as Location}
                onClose={handleClose}
                address={address}
            />
        )
    return (
        <SelectLocation
            location={location as Location | undefined}
            // @ts-expect-error
            onSelectLocation={(location) => handleSelectLocation(location)}
        />
    )
}
export default NewAddress

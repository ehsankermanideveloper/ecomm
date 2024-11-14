import { useEffect, useState, type FC } from 'react'
import NewAddressForm from './newAddressForm'
import SelectLocation from './SelectLocation'
import {
    GetAddressWithLocationType,
    Location,
    ResultAddress,
} from '@/queries/addresses/addresses'

interface NewAddressProps {
    handleClose: () => void
    address?: GetAddressWithLocationType
}

const NewAddress: FC<NewAddressProps> = ({ handleClose, address }) => {
    const [selectedLocation, setSelectedLocation] = useState<boolean>(false)
    const [location, setLocation] = useState<GetAddressWithLocationType>()

    useEffect(() => {
        console.log('address:  ', address)

        if (address?.location) setLocation(address)
    }, [address])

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
            onSelectLocation={(location) => handleSelectLocation(location)}
        />
    )
}
export default NewAddress

import {
    AddressType,
    GetAddressWithLocationType,
    Location,
} from '@/queries/addresses/addresses'
import { useEffect, useState, type FC } from 'react'
import NewAddressForm from './newAddressForm'
import SelectLocation from './SelectLocation'

interface NewAddressProps {
    handleClose?: () => void
    address?: AddressType | null
    addToCart?: boolean
}

const NewAddress: FC<NewAddressProps> = ({
    handleClose,
    address,
    addToCart = false,
}) => {
    const [selectedLocation, setSelectedLocation] = useState<boolean>(false)
    const [location, setLocation] = useState<{
        address?: GetAddressWithLocationType
        latitude?: number | null
        longitude?: number | null
    }>()

    const handleSelectLocation = ({
        address,
        location,
    }: {
        location: Partial<Location>
        address: GetAddressWithLocationType
    }) => {
        setLocation({ ...location, address })
        setSelectedLocation(true)
    }

    useEffect(() => {
        if (address?.location)
            setLocation({
                latitude: address?.location?.latitude,
                longitude: address?.location?.longitude,
            })
    }, [address])

    if (selectedLocation)
        return (
            <NewAddressForm
                addToCart={addToCart}
                location={location}
                onClose={handleClose}
                address={address}
            />
        )
    return (
        <SelectLocation
            isNew={address ? false : true}
            location={location as Location | undefined}
            onSelectLocation={(location) => handleSelectLocation(location)}
        />
    )
}
export default NewAddress

import { useEffect, useState, type FC } from 'react'
import NewAddressForm from './newAddressForm'
import SelectLocation from './SelectLocation'
import { Location, ResultAddress } from '@/queries/addresses/addresses'

interface NewAddressProps {
    handleClose: () => void
    address?: ResultAddress
}

const NewAddress: FC<NewAddressProps> = ({ handleClose, address }) => {
    const [selectedLocation, setSelectedLocation] = useState<boolean>(false)
    const [location, setLocation] = useState<
        (Location & { address: string }) | null
    >(null)

    useEffect(() => {
        if (address?.location) setLocation(address.location)
    }, [address])

    const handleSelectLocation = ({
        address,
        location,
    }: {
        location: Location
        address: string
    }) => {
        setLocation({ ...location, address })
        setSelectedLocation(true)
    }

    if (selectedLocation)
        return (
            <NewAddressForm
                postalAddress={location?.address}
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

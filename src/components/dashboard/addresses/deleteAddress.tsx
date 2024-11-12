import { Button } from '@/components/ui/button'
import { ResultAddress, useAddresses } from '@/queries/addresses/addresses'
import type { FC } from 'react'

interface deleteAddressProps {
    handleClose?: () => void
    address?: ResultAddress
}

const DeleteAddress: FC<deleteAddressProps> = ({ address, handleClose }) => {
    const { deleteAddress, refetch } = useAddresses()
    const handleDelete = async () => {
        if (address && handleClose) {
            deleteAddress.mutate(address.id)
            await refetch()
            handleClose()
        }
    }

    return (
        <div className="grid grid-cols-12 gap-10">
            {/* <Button
                variant="outline"
                className="col-span-6"
                onClick={handleClose}
            >
                Cancel
            </Button> */}
            <Button
                variant="destructive"
                className="col-span-6"
                onClick={handleDelete}
            >
                Delete
            </Button>
        </div>
    )
}
export default DeleteAddress

import { Button } from '@/components/ui/button'
import { ResultAddress, useAddresses } from '@/queries/addresses/addresses'
import type { FC } from 'react'

interface deleteAddressProps {
    handleClose: () => void
    address: ResultAddress
}

const DeleteAddress: FC<deleteAddressProps> = ({ address, handleClose }) => {
    const { deleteAddress, refetch } = useAddresses()

    const handleDelete = async () => {
        deleteAddress.mutate(address.id)
        await refetch()
        handleClose()
    }

    return (
        <div className="grid grid-cols-12 gap-10">
            <span className="col-span-12 text-lg font-normal text-gray-500">
                Are you sure you want to delete this?
            </span>
            <Button
                variant="outline"
                className="col-span-6"
                onClick={handleClose}
            >
                Cancel
            </Button>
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

'use client'
import { Button } from '@/components/ui/button'

import { ResultAddress, useAddresses } from '@/queries/addresses/addresses'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'

interface deleteAddressProps {
    handleClose?: () => void
    address?: ResultAddress
}

const DeleteAddress: FC<deleteAddressProps> = ({ address, handleClose }) => {
    const t = useTranslations()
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
            <Button
                variant="outline"
                className="col-span-6"
                onClick={handleClose}
            >
                {t('cancel')}
            </Button>

            <Button
                variant="destructive"
                className="col-span-6"
                onClick={handleDelete}
            >
                {t('delete')}
            </Button>
        </div>
    )
}
export default DeleteAddress

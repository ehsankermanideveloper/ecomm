'use client'
import useResponsive from '@/lib/useResponsive'
import { AddressType } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC, useCallback, useEffect } from 'react'
import AddNewAddressBtn from '../AddNewAddressBtn'
import AddressCart from './AddressCart'

interface ChooseAnAddressProps {
    addressId?: string
    addresses?: AddressType[]
    handleClose?: () => void
}

const ChooseAnAddress: FC<ChooseAnAddressProps> = ({
    handleClose,
    addressId,
    addresses,
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()

    const { partialAddInfo } = useCartActions()

    useEffect(() => {
        if (addresses && addresses.length > 0) {
            const isAddressIdValid = addresses.some(
                (addr) => addr.id === addressId
            )
            if (!addressId || !isAddressIdValid) {
                const defaultAddress =
                    addresses.find((addr) => addr.isDefault) || addresses[0]
                const defaultAddressId = defaultAddress.id
                partialAddInfo({ addressId: defaultAddressId })
            }
        }
    }, [addressId, addresses, partialAddInfo])

    const handleSelectAddress = useCallback(
        async (id: string) => {
            if (id) {
                partialAddInfo({ addressId: id }).finally(() => {
                    handleClose?.()
                })
            }
        },
        [partialAddInfo, handleClose]
    )

    const sortedAddresses = addresses
        ? [...addresses].sort((a, b) => {
              if (a.id === addressId) return -1
              if (b.id === addressId) return 1
              return 0
          })
        : []

    return (
        <>
            {sortedAddresses?.length === 0 && (
                <div className="flex w-full flex-col items-center gap-4">
                     <Image
                   loading="lazy"
                        src="/icons/empty-address.svg"
                        alt=""
                        width={250}
                        height={200}
                    />
                    <p className="text-2xl font-semibold text-grayscale-950">
                        {t('address-empty')}
                    </p>
                    <p className="text-center text-sm font-medium text-grayscale-700">
                        {t('address-empty-message')}
                    </p>
                    {isDesktop && (
                        <AddNewAddressBtn
                            addToCart
                            className="bg-primary-700 px-4 text-white"
                        />
                    )}
                </div>
            )}

            <div className="flex flex-col gap-3 ">
                {sortedAddresses.map((address) => {
                    const { id } = address

                    return (
                        <label
                            htmlFor={isDesktop ? id : undefined}
                            key={id}
                            className="flex cursor-pointer flex-row items-start gap-3 "
                        >
                            {isDesktop && (
                                <input
                                    type="radio"
                                    value={id}
                                    id={id}
                                    checked={addressId === id}
                                    className="mt-5"
                                    name="address"
                                    onChange={(e) =>
                                        handleSelectAddress(e.target.value)
                                    }
                                />
                            )}
                            <AddressCart
                                address={address}
                                addressId={addressId as string}
                                handleClose={handleClose}
                            />
                        </label>
                    )
                })}
            </div>
        </>
    )
}

export default ChooseAnAddress

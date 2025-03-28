'use client'

import Image from '@/components/image'
import Modal2 from '@/components/modals/modal2'
import OptionButton from '@/components/optionButton'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import marker from '@/icons/marker.svg'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import {
    CallCalling,
    Edit2,
    Location,
    LocationAdd,
    Map,
    More,
    Trash,
    User,
} from 'iconsax-react'
import { FC, useCallback, useState } from 'react'
import AddNewAddressModal from '../AddNewAddressModal'
import { Button } from '@/components/ui/button'
import { toast } from 'react-toastify'
import { useTranslations } from 'next-intl'

const googleApiKey = process.env.NEXT_PUBLIC_GOOGLE_API_MAP

interface ChooseAnAddressProps {
    onSelectAddress?: (addressId: string) => void
    addressId?: string
    addresses?: AddressType[]
    handleClose?: () => void
}

const ChooseAnAddress: FC<ChooseAnAddressProps> = ({
    handleClose,
    onSelectAddress,
    addressId,
    addresses,
}) => {
    const t = useTranslations()
    const dir = useDir()
    const [isAddressId, setIsAddressId] = useState<string | undefined>()
    const [address, setAddress] = useState<AddressType>()
    const [selected, setSelected] = useState<string | undefined>(addressId)
    const [deleteId, setDeleteId] = useState<string | undefined>()

    const { deleteAddress, refetch } = useAddresses()
    const { partialAddInfo, refetch: refetchCart } = useCartActions()

    const handleSelectAddress = (addressId: string) => {
        onSelectAddress?.(addressId)
        setSelected(addressId)
        partialAddInfo({ addressId }).then(res=>{
            if(res.success){
                refetchCart()
                refetch()
            }
        })
        handleClose?.()
    }

    const handleDelete = useCallback(() => {
        if (!deleteId) return

        deleteAddress.mutateAsync(deleteId).then((res) => {
            if (res?.success) {
                refetchCart()
                refetch()
                setDeleteId(undefined)
                toast.success(res?.snackbar?.message)
            } else {
                toast.error(res?.snackbar?.message)
            }
        })
    }, [deleteId])

    const UpdateModalName = () => (
        <div className="relative flex flex-col py-3">
            <div className="-mt-2 mb-2 flex aspect-square w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <div className="flex aspect-square w-9 items-center justify-center rounded-full bg-primary-100">
                    <LocationAdd size={20} />
                </div>
            </div>
            <div>
                <p className="text-lg font-semibold">Update New Address</p>
                <p className="text-sm font-medium text-grayscale-700">
                    Add your new address here.
                </p>
            </div>
        </div>
    )
    const DeleteModal = () => (
        <>
            <div className="absolute top-2 flex aspect-square w-12 items-center justify-center rounded-full bg-error-50">
                <div className="flex aspect-square w-8 items-center justify-center rounded-full bg-error-100">
                    <Trash className="h-5 w-5 text-[#df5d54]" />
                </div>
            </div>
            <div className="flex flex-col gap-3 pt-10">
                <p className="text-lg font-semibold text-grayscale-950">
                {t('address-delete')}
                </p>
                <p className="text-sm text-grayscale-700">
                    Are you sure you want to delete this Address from your cart?
                </p>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        className="text-grayscale-700"
                        onClick={() => {
                            setDeleteId(undefined)
                        }}
                    >
                    {t('cancel')}
                    </Button>
                    <Button
                        variant="destructive"
                        className="text-white"
                        onClick={handleDelete}
                    >
                        {t('address-delete')}
                    </Button>
                </div>
            </div>
        </>
    )

    return (
        <>
            <Modal2
                open={isAddressId ? true : false}
                trigger=""
                modalName=''
                onClose={() => {
                    setIsAddressId(undefined)
                    refetchCart()
                }}
                component={
                    <div className='h-full overflow-y-auto'>
                        <UpdateModalName />
                        <AddNewAddressModal
                        address={address}
                        onClose={() => {
                            setIsAddressId(undefined)
                            refetchCart()
                        }}
                    />
                    </div>
                }
                className="h-auto max-w-[40rem] px-0"
            />

            <Modal2
                open={deleteId ? true : false}
                onClose={() => setDeleteId(undefined)}
                trigger=""
                modalName=""
                className="h-auto max-w-[30rem]"
                component={<DeleteModal />}
            />

            <RadioGroup
                value={selected}
                className="flex flex-col gap-3"
                onValueChange={handleSelectAddress}
                dir={dir}
            >
                {addresses?.map((address) => {
                    const {
                        id,
                        postalAddress,
                        name,
                        location,
                        phone,
                        city,
                        country,
                        postalCode,
                        additionalForAddress,
                        isDefault,
                        deliveryDescription,
                        label,
                    } = address

                    return (
                        <div
                            key={id}
                            onClick={() => {handleSelectAddress(id)}}
                            className="flex cursor-pointer flex-row gap-3"
                        >
                            <RadioGroupItem
                                value={id}
                                id={id}
                                className="mt-5 hidden lg:block"
                            />
                            <div className="flex w-full flex-col gap-5 rounded-2xl border border-[#D3E0E4] p-4">
                                <div className="flex items-center justify-between font-semibold text-grayscale-950">
                                    <p className="flex items-center gap-1 truncate font-semibold">
                                        <RadioGroupItem
                                            value={id}
                                            id={id}
                                            className="me-2 lg:hidden"
                                        />
                                        {label}
                                        {isDefault && (
                                            <span className="rounded-2xl bg-success-50 px-2 py-0.5 text-xs font-medium text-success-700">
                                                Default
                                            </span>
                                        )}
                                    </p>
                                    {selected === id && (
                                        <OptionButton
                                            options={[
                                                {
                                                    title: (
                                                        <p className="flex items-center gap-1">
                                                            <Edit2 size={18} />
                                                            {t('Edit-Address')}
                                                        </p>
                                                    ),
                                                    action() {
                                                        setIsAddressId(id)
                                                        setAddress(address)
                                                    },
                                                },
                                                {
                                                    title: (
                                                        <p className="flex items-center gap-1 text-error-600">
                                                            <Trash size={18} />
                                                           {t('address-delete')}
                                                        </p>
                                                    ),
                                                    action() {
                                                        setDeleteId(id)
                                                    },
                                                },
                                            ]}
                                            button={
                                                <More
                                                    className="rotate-90"
                                                    size={22}
                                                    color="#2f3237"
                                                />
                                            }
                                        />
                                    )}
                                </div>

                                <div
                                    className={cn(
                                        'flex flex-1 transform items-start gap-3'
                                    )}
                                >
                                    <Image
                                        src={`https://maps.googleapis.com/maps/api/staticmap?center=${location?.latitude},${location?.longitude}&zoom=15&size=150x150&maptype=roadmap&key=${googleApiKey}&markers=icon:${marker}%7C${location?.latitude},${location?.longitude}`}
                                        alt=""
                                        width={78}
                                        height={78}
                                        className={cn(
                                            'hidden aspect-square transform rounded-lg lg:block',
                                            selected === id ? 'w-32' : 'w-20'
                                        )}
                                    />

                                    <div className="flex flex-col gap-1 text-grayscale-950">
                                        <p className={cn('font-bold')}>
                                            {additionalForAddress}
                                        </p>
                                        <div
                                            className={cn('flex gap-1 text-sm')}
                                        >
                                            <Location
                                                size={16}
                                                variant="Outline"
                                            />
                                            <p>
                                                {`${city?.name}, ${country?.name} ${postalCode}`}
                                            </p>
                                        </div>
                                        {selected === id && (
                                            <>
                                                <p
                                                    className={cn(
                                                        'flex gap-1 text-sm font-normal'
                                                    )}
                                                >
                                                    <User
                                                        size={16}
                                                        variant="Outline"
                                                    />
                                                    {name}
                                                </p>
                                                <p
                                                    className={cn(
                                                        'flex gap-1 text-sm font-normal'
                                                    )}
                                                >
                                                    <CallCalling
                                                        size={16}
                                                        variant="Outline"
                                                    />
                                                    {phone}
                                                </p>
                                            </>
                                        )}
                                        <div className="flex items-center gap-1 text-sm font-semibold text-primary-600">
                                            <Map size={16} />
                                            <p className="underline">
                                                {postalAddress ?? ''}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                {selected === id && (
                                    <>
                                        <hr />
                                        <div className="space-y-1 text-sm font-medium text-grayscale-950">
                                            <p>Delivery instructions:</p>
                                            <p className="text-grayscale-700">
                                                {deliveryDescription}
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    )
                })}
            </RadioGroup>
        </>
    )
}

export default ChooseAnAddress

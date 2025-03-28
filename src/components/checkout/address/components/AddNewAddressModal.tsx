'use client'
import MapWithMarker from '@/components/map/MapWithMarker'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { getCartData } from '@/redux/cart/cartSlice'
import { useAppDispatch } from '@/redux/store'
import { Map } from 'iconsax-react'
import { useEffect, useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import GPSbutton from './GPSbutton'
import { cn } from '@/lib/utils'
import useDir from '@/hooks/useDir'
import { useTranslations } from 'next-intl'

export type CardAddress = {
    countryId?: string
    stateId?: string
    cityId?: string
    postalCode?: string
    additionalForAddress?: string
    name?: string
    phone?: string
    label?: string
    isDefault?: boolean
    deliveryDescription?: string
}
type LocationType = {
    location?: { lat: number; lng: number }
    address?: string
}
type AddNewAddressModalProps = {
    isOpen?: boolean
    onClose?: () => void
    address?: AddressType
    className?: string
}

const AddNewAddressModal = ({
    onClose,
    address,
    className,
}: AddNewAddressModalProps) => {
    const t = useTranslations()
    const dispatch = useAppDispatch()
    const { userData } = useUserData()
    const dir = useDir()
    const lastName = userData?.lastName
    const firstName = userData?.firstName
    const phone = userData?.phone
    const [isPin, setIsPin] = useState(false)
    const [pinAddress, setPinAddress] = useState<LocationType | undefined>(
        undefined
    )
    const [detailAddress, setDetailAddress] = useState<{
        country?: string
        state?: string
        city?: string
        address?: string
    }>()

    const defaultValues: CardAddress | undefined = address
        ? {
              countryId: address?.country?.id,
              stateId: address?.state?.id,
              cityId: address?.city?.id,
              postalCode: address?.postalCode,
              additionalForAddress: address?.additionalForAddress,
              name: address?.name,
              phone: address?.phone,
              label: address?.label,
              deliveryDescription: address?.deliveryDescription,
              isDefault: address?.isDefault,
          }
        : undefined

    const { cities, countries, states, getStates, getCities, updateAddress } =
        useAddresses()

    const { partialAddInfo, refetch } = useCartActions()

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        setValue,
        getValues,
    } = useForm<CardAddress>({ defaultValues })
    const [isRecipient, setIsRecipient] = useState<boolean>(false)

    const onSubmit: SubmitHandler<CardAddress> = (data) => {
        const {
            countryId,
            stateId,
            cityId,
            phone,
            additionalForAddress,
            postalCode,
            name,
            deliveryDescription,
            label,
            isDefault,
        } = data

        const addressId = address?.id || undefined

        const dataInsert = {
            countryId,
            stateId,
            cityId,
            additionalForAddress,
            postalAddress: pinAddress?.address,
            location: {
                latitude: pinAddress?.location?.lat,
                longitude: pinAddress?.location?.lng,
            },
            postalCode,
            phone,
            name,
            deliveryDescription,
            label,
            isDefault,
        }

        if (addressId)
            updateAddress.mutateAsync(
                {
                    id: addressId,
                    data: dataInsert,
                },
                {
                    onSuccess: async (res) => {
                        if (res?.success) {
                            dispatch(getCartData())
                            if (onClose) onClose()
                        } else toast.error(res.snackbar?.message)
                    },
                }
            )
        else
            partialAddInfo({
                addressId,
                address: dataInsert,
            }).then((res) => {
                if (res?.success) {
                    refetch()
                    dispatch(getCartData())
                    if (onClose) onClose()
                } else toast.error(res.snackbar?.message)
            })
    }

    useEffect(() => {
        if (!address?.id) return

        if (address?.country?.id) getStates(address?.country?.id)
        if (address?.state?.id) getCities(address?.state?.id)
        setDetailAddress({
            country: address?.country?.name,
            state: address?.state?.name,
            city: address?.city?.name,
            address: address?.additionalForAddress,
        })
        setPinAddress({
            address: address?.postalAddress,
            location: {
                lat: address?.location?.latitude as number,
                lng: address?.location?.longitude as number,
            },
        })
    }, [address])

    useEffect(() => {
        if (isRecipient) {
            setValue('name', firstName + ' ' + lastName)
            setValue('phone', phone)
        }
    }, [isRecipient])

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className={cn('space-y-4', className)}
            >
                <div className="grid gap-4 lg:grid-cols-2">
                    <FormField label={t('country')} error={errors.countryId}>
                        <Controller
                            name="countryId"
                            control={control}
                            rules={{ required: t('country-require') }}
                            render={({ field }) => (
                                <Select
                                    value={field.value}
                                    onValueChange={(value) => {
                                        field.onChange(value)
                                        getStates(value)
                                        setDetailAddress((prev) => ({
                                            ...prev,
                                            country: countries?.result?.find(
                                                (f) => f.id === value
                                            )?.name,
                                        }))
                                    }}
                                    dir={dir}
                                >
                                    <SelectTrigger>
                                        <SelectValue
                                            placeholder={t('country-select')}
                                        />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {countries?.result?.map((country) => (
                                            <SelectItem value={country?.id}>
                                                {country?.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        />
                    </FormField>

                    <FormField label={t('province')} error={errors.stateId}>
                        <Controller
                            name="stateId"
                            control={control}
                            rules={{ required: t('province-require') }}
                            render={({ field }) => (
                                <Select
                                    value={field.value}
                                    onValueChange={(value) => {
                                        field.onChange(value)
                                        getCities(value)

                                        setDetailAddress((prev) => ({
                                            ...prev,
                                            state: states?.result?.find(
                                                (f) => f.id === value
                                            )?.name,
                                        }))
                                    }}
                                    dir={dir}
                                >
                                    <SelectTrigger>
                                        <SelectValue
                                            placeholder={t('province-select')}
                                        />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {states?.result?.map((state) => (
                                            <SelectItem value={state?.id}>
                                                {state?.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        />
                    </FormField>

                    <FormField label={t('city')} error={errors.cityId}>
                        <Controller
                            name="cityId"
                            control={control}
                            rules={{ required: t('city-require') }}
                            render={({ field }) => (
                                <Select
                                    value={field.value}
                                    onValueChange={(value) => {
                                        field.onChange(value)

                                        setDetailAddress((prev) => ({
                                            ...prev,
                                            city: cities?.result?.find(
                                                (f) => f.id === value
                                            )?.name,
                                        }))
                                    }}
                                    dir={dir}
                                >
                                    <SelectTrigger>
                                        <SelectValue
                                            placeholder={t('city-select')}
                                        />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {cities?.result?.map((city) => (
                                            <SelectItem value={city?.id}>
                                                {city?.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        />
                    </FormField>

                    <FormField
                        label={t('postal-code')}
                        error={errors.postalCode}
                    >
                        <Input
                            {...register('postalCode')}
                            placeholder={t('postal-code-placeholder')}
                        />
                    </FormField>
                </div>

                <FormField
                    label={t('address-details')}
                    error={errors.additionalForAddress}
                >
                    <Controller
                        name="additionalForAddress"
                        control={control}
                        rules={{ required: t('address-require-message') }}
                        render={({ field }) => (
                            <div className="relative flex items-center">
                                <Input
                                    placeholder={t('address-pin-placeholder')}
                                    defaultValue={detailAddress?.address}
                                    onChange={(value) => {
                                        field.onChange(value.target.value)
                                        setDetailAddress((prev) => ({
                                            ...prev,
                                            address: value.target.value,
                                        }))
                                    }}
                                />

                                <GPSbutton
                                    className="absolute end-0 hover:scale-105 hover:bg-transparent"
                                    onChangeValue={(value) => {
                                        setDetailAddress((prev) => ({
                                            ...prev,
                                            address: value,
                                        }))
                                    }}
                                />
                            </div>
                        )}
                    />
                </FormField>

                {(detailAddress?.address || address?.postalAddress) && (
                    <button
                        type="button"
                        className="flex items-start gap-1 text-sm text-primary-600"
                        onClick={() => setIsPin(true)}
                    >
                        <Map size={16} />
                        <span className="underline">
                            {pinAddress?.address ?? t('address-pin')}
                        </span>
                    </button>
                )}

                <div className="flex flex-col gap-4">
                    <p className="text-lg font-semibold text-grayscale-950">
                        {t('recipient-details')}
                    </p>

                    <label className="flex items-center gap-2">
                        <Checkbox
                            checked={isRecipient}
                            onCheckedChange={(checked) =>
                                setIsRecipient(!!checked)
                            }
                        />
                        <span className="text-grayscale-950">
                            {t('recipient-myself')}
                        </span>
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                        <FormField label={t('name')} error={errors.name}>
                            <Input
                                {...register('name', {
                                    required: t('name-required'),
                                })}
                                placeholder={t('name-placeholder')}
                                disabled={isRecipient ? true : false}
                                className={
                                    isRecipient
                                        ? 'bg-grayscale-50 text-grayscale-600'
                                        : ''
                                }
                            />
                        </FormField>

                        <FormField
                            label={t('phone-number')}
                            error={errors.phone}
                        >
                            <Input
                                {...register('phone', {
                                    required: t('phone-require'),
                                })}
                                placeholder="+93 xxx-xxx-xxx"
                                disabled={isRecipient ? true : false}
                                className={cn(
                                    'rtl:text-right',
                                    isRecipient
                                        ? 'bg-grayscale-50 text-grayscale-600'
                                        : ''
                                )}
                                dir="ltr"
                            />
                        </FormField>
                    </div>

                    <FormField
                        label={t('delivery-instructions')}
                        error={errors.deliveryDescription}
                    >
                        <Textarea
                            {...register('deliveryDescription')}
                            placeholder={t('delivery-instructions-placeholder')}
                        />
                    </FormField>
                    <div className="grid gap-4 lg:grid-cols-2">
                        <FormField
                            label={t('address-label')}
                            error={errors.label}
                        >
                            <Controller
                                name="label"
                                control={control}
                                rules={{
                                    required: t('address-label-require'),
                                }}
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        placeholder={t(
                                            'address-label-placeholder'
                                        )}
                                    />
                                )}
                            />
                        </FormField>
                    </div>
                    <label className="flex items-center gap-2 text-sm text-grayscale-950">
                        <Controller
                            name="isDefault"
                            control={control}
                            render={({ field }) => (
                                <input
                                    type="checkbox"
                                    onChange={field.onChange}
                                    checked={getValues('isDefault')}
                                />
                            )}
                        />
                        {t('address-default')}
                    </label>
                </div>

                <div className="sticky bottom-0 flex justify-start gap-2 bg-white pt-3">
                    <Button
                        variant="outline"
                        type="button"
                        onClick={onClose}
                        className="text-grayscale-700"
                    >
                        {t('cancel')}
                    </Button>
                    <Button type="submit">{t('address-add')}</Button>
                </div>
            </form>

            <Modal2
                component={
                    <div className="h-full overflow-y-auto">
                        <MapWithMarker
                            defaultAddress={`${detailAddress?.address}, ${detailAddress?.city}, ${detailAddress?.state}, ${detailAddress?.country}`}
                            onChangeValue={(data) => {
                                setIsPin(false)
                                setPinAddress(data)
                            }}
                            backHandle={() => setIsPin(false)}
                        />
                    </div>
                }
                trigger=""
                modalName=""
                open={isPin}
                className="h-[92vh] w-full max-w-[40rem] px-0"
            />
        </>
    )
}

type FormFieldProps = {
    label: string
    error?: any
    children: React.ReactNode
    className?: string
}

const FormField = ({ label, error, children, className }: FormFieldProps) => (
    <label className={cn('block w-full', className)}>
        <p className="text-sm text-grayscale-950">{label}</p>
        {children}
        {error && <p className="text-sm text-red-500">{error.message}</p>}
    </label>
)

export default AddNewAddressModal

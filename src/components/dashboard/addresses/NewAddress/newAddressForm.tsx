'use client'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/form/select/SelectWithActionButton'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Location as LocationIcon } from 'iconsax-react'
import {
    AddressType,
    GetAddressWithLocationType,
    Location,
    NewAddress,
    useAddresses,
} from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'

import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import useUserData from '@/queries/user/useUserData'
import disableOnWheel from '@/lib/disableOnWheel'

interface NewAddressFormProps {
    location?: {
        address?: GetAddressWithLocationType
        latitude?: number | null
        longitude?: number | null
    }
    onClose?: () => void
    address?: AddressType | null
    addToCart?: boolean
}
const NewAddressForm: FC<NewAddressFormProps> = ({
    location,
    onClose,
    address,
    addToCart,
}) => {
    const t = useTranslations()
    const [useMyName, setUseMyName] = useState<boolean>(false)
    const {
        cities,
        countries,
        states,
        getStates,
        getCities,
        refetch,
        updateAddress,
        newAddress,
    } = useAddresses()
    const { userData } = useUserData()
    const lastName = userData?.lastName
    const firstName = userData?.firstName
    const phone = userData?.phone
    const { partialAddInfo } = useCartActions()
    const {
        watch,
        register,
        getValues,
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm<NewAddress>()

    useEffect(() => {
        setValue('cityId', location?.address?.location?.city?.id ?? '')
        setValue('postalAddress', location?.address?.address ?? '')
        setValue('countryId', location?.address?.location?.country?.id ?? '')
        setValue('stateId', location?.address?.location?.state?.id ?? '')
        setValue(
            'postalCode',
            String(location?.address?.location?.city?.zipCode) ?? ''
        )
        setValue('name', address?.name ?? '')
        setValue('phone', address?.phone ?? '')
        setValue('additionalForAddress', address?.additionalForAddress ?? '')
    }, [address, location])

    const onSubmit: SubmitHandler<NewAddress> = async (data) => {
        if (address?.id && addToCart)
            updateAddress.mutateAsync(
                {
                    data: {
                        ...data,
                        location: {
                            latitude: location?.latitude,
                            longitude: location?.longitude,
                        },
                    },
                    id: address?.id,
                },
                {
                    onSuccess: async () => {
                        await refetch()
                    },
                }
            )
        else if (!address?.id && addToCart) {
            await partialAddInfo({
                address: {
                    ...data,
                    location: {
                        latitude: location?.latitude,
                        longitude: location?.longitude,
                    },
                },
            })
        } else {
            newAddress.mutate({
                ...data,
                type: 'user',
                location: {
                    latitude: location?.latitude,
                    longitude: location?.longitude,
                },
            })
        }
        onClose?.()
    }
    useEffect(() => {
        if (useMyName) {
            setValue('name', `${firstName} ${lastName}`)
            setValue('phone', phone || '')
        } else {
            setValue('name', '')
            setValue('phone', '')
        }
    }, [useMyName])

    useEffect(() => {
        const countryId = getValues('countryId')
        if (countryId) getStates(countryId)
    }, [watch('countryId')])

    useEffect(() => {
        const stateId = getValues('stateId')
        if (stateId) getCities(stateId)
    }, [watch('stateId')])

    useEffect(() => {
        register('countryId', { required: t('country-require') })
        register('cityId', { required: t('city-require') })
        register('stateId', { required: t('state-require') })
    }, [register])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative -mt-5 grid h-dvh grid-cols-12 gap-4 lg:h-full"
        >
            <div className="col-span-12">
                <div className="flex aspect-square w-14 items-center justify-center rounded-full bg-primary-50">
                    <div className="flex aspect-square w-10 items-center justify-center rounded-full bg-primary-100">
                        <LocationIcon size={20} className="text-primary-600" />
                    </div>
                </div>

                <div className="mt-5">
                    <p className="text-lg font-semibold text-grayscale-950">
                        {t('address-details')}
                    </p>
                    <p className="text-sm font-medium text-grayscale-700">
                        {t('CompleteYourAddressDetails')}
                    </p>
                </div>
            </div>
            <div className="col-span-12 flex flex-col items-start justify-start gap-1">
                <InputWithActionButton
                    readOnly
                    defaultValue={watch('postalAddress')}
                    disabled={useMyName}
                    {...register('postalAddress', {
                        required: t('ThisFieldIsRequired'),
                    })}
                    error={errors?.postalAddress?.message}
                    // button={<HelpCircle height={20} width={20} />}
                    placeholder={t('EnterPostalAddress')}
                    label={t('DeliveryInformation')}
                />
                <span className="text-sm font-medium text-[#3E5D66]">
                    {t(
                        'The-above-address-is-entered-based-on-your-selected-location'
                    )}
                </span>
            </div>
            <InputWithActionButton
                className="col-span-12"
                defaultValue={getValues('additionalForAddress')}
                {...register('additionalForAddress', {
                    required: t('ThisFieldIsRequired'),
                })}
                error={errors?.additionalForAddress?.message}
                // button={<HelpCircle height={20} width={20} />}
                placeholder={t('EnterAdditional')}
                label={
                    t(
                        'Additional-Information-like-House-Number-Floor-Apartment-Number-etc'
                    ) + '...'
                }
            />
            <Select
                disabled
                value={location?.address?.location?.country?.id}
                onValueChange={(e) => setValue('countryId', e)}
            >
                <SelectTrigger
                    label={t('country')}
                    className="col-span-12 w-full lg:col-span-6"
                    error={errors?.countryId?.message}
                >
                    <SelectValue
                        className="placeholder:text-red-500"
                        placeholder={t('country')}
                    />
                </SelectTrigger>
                <SelectContent className="z-[200]">
                    {countries?.map((country) => (
                        <SelectItem key={country?.id} value={country?.id}>
                            {country?.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Select
                disabled
                value={location?.address?.location?.state?.id}
                onValueChange={(e) => setValue('stateId', e)}
            >
                <SelectTrigger
                    error={errors?.stateId?.message}
                    label={t('state')}
                    className="col-span-12 w-full lg:col-span-6"
                >
                    <SelectValue placeholder={t('state')} />
                </SelectTrigger>
                <SelectContent className="z-[200]">
                    <SelectGroup>
                        {states?.result?.map((state) => (
                            <SelectItem key={state?.id} value={state?.id}>
                                {state?.name}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Select
                disabled
                value={location?.address?.location?.city?.id}
                onValueChange={(e) => setValue('cityId', e)}
            >
                <SelectTrigger
                    error={errors?.cityId?.message}
                    label={t('city')}
                    className="col-span-12 w-full lg:col-span-6"
                    // icon={<HelpCircle height={20} width={20} />}
                >
                    <SelectValue placeholder={t('city')} />
                </SelectTrigger>
                <SelectContent className="z-[200]">
                    <SelectGroup>
                        {cities?.result?.map((city) => (
                            <SelectItem key={city?.id} value={city?.id}>
                                {city?.name}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>

            <InputWithActionButton
                readOnly
                className="col-span-12 lg:col-span-6"
                placeholder={t('zip-code')}
                label={t('zip-code')}
                type="text"
                {...register('postalCode', {
                    required: t('zip-code-required'),
                })}
                error={errors?.postalCode?.message}
            />
            <div className="col-span-12 flex flex-col gap-2">
                <span className="col-span-2 text-xl font-bold text-[#212121]">
                    {t('recipient-details')}
                </span>
                <span className="col-span-2 flex flex-row items-center justify-start gap-2">
                    <Checkbox
                        disabled={
                            lastName === null ||
                            firstName === null ||
                            phone === null
                        }
                        checked={useMyName}
                        className=""
                        onCheckedChange={(e) => setUseMyName(e as boolean)}
                    />
                    {t('recipient-myself')}
                </span>
                <div className="grid grid-cols-2 gap-5">
                    <InputWithActionButton
                        className="col-span-2 lg:col-span-1"
                        defaultValue={getValues('name')}
                        disabled={useMyName}
                        {...register('name', { required: t('name-required') })}
                        error={errors?.name?.message}
                        // button={<HelpCircle height={20} width={20} />}
                        placeholder={t('name-full')}
                        label={t('name')}
                    />
                    <InputWithActionButton
                        className="col-span-2 lg:col-span-1"
                        defaultValue={getValues('phone')}
                        disabled={useMyName}
                        {...register('phone', {
                            required: t('phone-require'),
                        })}
                        error={errors?.phone?.message}
                        // button={<HelpCircle height={20} width={20} />}
                        placeholder={t('phone-number')}
                        label={t('phone-number')}
                        type={useMyName ? 'text' : 'number'}
                        onFocus={disableOnWheel}
                        style={{ direction: 'ltr' }}
                    />
                </div>
            </div>

            <div className="col-span-12 w-full">
                <Button
                    loading={newAddress?.isPending}
                    disabled={newAddress?.isPending}
                    type="submit"
                    className="h-12 w-full rounded-[0.75rem] bg-primary-600 px-4 py-3 text-base font-semibold text-[#fff] lg:w-auto"
                >
                    {t('address-confirm')}
                </Button>
            </div>
        </form>
    )
}
export default NewAddressForm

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
import {
    EditAddress,
    GetAddressWithLocationType,
    Location,
    NewAddress,
    ResultAddress,
    useAddresses,
} from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

interface NewAddressFormProps {
    postalAddress?: GetAddressWithLocationType
    location?: Location
    onClose?: () => void
    address?: EditAddress
}
const NewAddressForm: FC<NewAddressFormProps> = ({
    postalAddress,
    location,
    onClose,
    address,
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
        if (address?.address?.id) {
            setValue('cityId', address.address?.cityId)
            setValue('countryId', address.address?.countryId)
            setValue('stateId', address.address?.stateId)
            setValue('postalCode', address.address?.postalCode)
            setValue('name', address.address?.name)
            setValue('phone', address.address?.phone)
        }
    }, [address])

    const onSubmit: SubmitHandler<NewAddress> = (data) => {
        if (address?.address?.id)
            updateAddress.mutate(
                { data, id: address?.address?.id },
                {
                    onSuccess: async () => {
                        await refetch()
                    },
                }
            )
        else partialAddInfo({ address: data })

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
        if (postalAddress) {
            setValue('postalAddress', postalAddress?.address?.address)
            setValue('countryId', postalAddress?.address?.location?.country?.id)
            setValue('stateId', postalAddress?.address?.location?.state?.id)
            setValue('cityId', postalAddress?.address?.location?.city?.id)
        }

        if (location) setValue('location', location)
    }, [postalAddress])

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
            className="grid grid-cols-12 gap-x-5 gap-y-8"
        >
            <div className="col-span-12">
                <div className="relative flex flex-col gap-1">
                    <label className="text-sm font-medium text-[#3E5D66]">
                        {t('delivery-information')}
                    </label>
                    <textarea
                        defaultValue={getValues('postalAddress')}
                        // button={<HelpCircle height={20} width={20} />}
                        placeholder="enter your Address"
                        {...register('postalAddress')}
                        className="flex w-full resize-none flex-row items-center gap-2 rounded-lg border border-[#ACC6CD] p-3 font-normal text-[#5F8D98] focus-within:outline-none"
                    />
                </div>
                <p className="mt-3 text-lg text-[#3E5D66]">
                    {t('address-select-location')}
                </p>
            </div>
            <Select
                defaultValue={
                    postalAddress?.address?.location?.country?.id ?? ''
                }
                value={getValues('countryId')}
                onValueChange={(e) => setValue('countryId', e)}
            >
                <SelectTrigger
                    label={t('country')}
                    className="col-span-6 w-full"
                    // icon={<HelpCircle height={20} width={20} />}
                    error={errors?.countryId?.message}
                >
                    <SelectValue
                        className="placeholder:text-red-500"
                        placeholder={t('country')}
                    />
                </SelectTrigger>
                <SelectContent>
                    {countries?.result?.map((country) => (
                        <SelectItem key={country?.id} value={country?.id}>
                            {country?.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Select
                defaultValue={postalAddress?.address?.location?.state?.id ?? ''}
                value={getValues('stateId')}
                onValueChange={(e) => setValue('stateId', e)}
            >
                <SelectTrigger
                    error={errors?.stateId?.message}
                    label={t('state')}
                    className="col-span-6 w-full"
                    // icon={<HelpCircle height={20} width={20} />}
                >
                    <SelectValue placeholder={t('state')} />
                </SelectTrigger>
                <SelectContent>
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
                defaultValue={postalAddress?.address?.location?.city?.id ?? ''}
                value={getValues('cityId')}
                onValueChange={(e) => setValue('cityId', e)}
            >
                <SelectTrigger
                    error={errors?.cityId?.message}
                    label={t('city')}
                    className="col-span-6 w-full"
                    // icon={<HelpCircle height={20} width={20} />}
                >
                    <SelectValue placeholder={t('city')} />
                </SelectTrigger>
                <SelectContent>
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
                // button={<HelpCircle height={20} width={20} />}
                className="col-span-6"
                placeholder={t('zip-code')}
                label={t('zip-code')}
                defaultValue={getValues('postalCode')}
                type="number"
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
                        defaultValue={getValues('name')}
                        disabled={useMyName}
                        {...register('name', { required: t('name-required') })}
                        error={errors?.name?.message}
                        // button={<HelpCircle height={20} width={20} />}
                        placeholder={t('name-full')}
                        label={t('name')}
                    />
                    <InputWithActionButton
                        defaultValue={getValues('phone')}
                        disabled={useMyName}
                        {...register('phone', {
                            required: t('phone-require'),
                        })}
                        error={errors?.phone?.message}
                        // button={<HelpCircle height={20} width={20} />}
                        placeholder={t('phone-number')}
                        label={t('phone-number')}
                        type="number"
                    />
                </div>
            </div>

            <div>
                <Button
                    type="submit"
                    className="h-12 rounded-[0.75rem] bg-primary-600 px-4 py-3 text-base font-semibold text-[#fff]"
                >
                    {t('address-confirm')}
                </Button>
            </div>
        </form>
    )
}
export default NewAddressForm

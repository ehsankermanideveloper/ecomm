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
import { useUserData } from '@/queries/user/getUserData'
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
        register('countryId', { required: 'Country is required' })
        register('cityId', { required: 'City is required' })
        register('stateId', { required: 'State is required' })
    }, [register])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-12 gap-x-5 gap-y-8"
        >
            <div className="col-span-12">
                <div className="relative flex flex-col gap-1">
                    <label className="text-sm font-medium text-[#3E5D66]">
                        Delivery information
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
                    The above address is entered based on your selected location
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
                    label="Country"
                    className="col-span-6 w-full"
                    // icon={<HelpCircle height={20} width={20} />}
                    error={errors?.countryId?.message}
                >
                    <SelectValue
                        className="placeholder:text-red-500"
                        placeholder="Country"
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
                    label="State"
                    className="col-span-6 w-full"
                    // icon={<HelpCircle height={20} width={20} />}
                >
                    <SelectValue placeholder="State" />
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
                    label="City"
                    className="col-span-6 w-full"
                    // icon={<HelpCircle height={20} width={20} />}
                >
                    <SelectValue placeholder="City" />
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
                placeholder="ZIP Code"
                label="ZIP Code"
                defaultValue={getValues('postalCode')}
                type="number"
                {...register('postalCode', {
                    required: 'ZIP Code is required',
                })}
                error={errors?.postalCode?.message}
            />
            <div className="col-span-12 flex flex-col gap-2">
                <span className="col-span-2 text-xl font-bold text-[#212121]">
                    Details of the Recipient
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
                    I am the recipient myself
                </span>
                <div className="grid grid-cols-2 gap-5">
                    <InputWithActionButton
                        defaultValue={getValues('name')}
                        disabled={useMyName}
                        {...register('name', { required: 'Name is required' })}
                        error={errors?.name?.message}
                        // button={<HelpCircle height={20} width={20} />}
                        placeholder="Enter your full name"
                        label="Name"
                    />
                    <InputWithActionButton
                        defaultValue={getValues('phone')}
                        disabled={useMyName}
                        {...register('phone', {
                            required: 'Phone number is required',
                        })}
                        error={errors?.phone?.message}
                        // button={<HelpCircle height={20} width={20} />}
                        placeholder="Phone number"
                        label="Phone number"
                        type="number"
                    />
                </div>
            </div>

            <div>
                <Button
                    type="submit"
                    className="h-12 rounded-[0.75rem] bg-primary-600 px-4 py-3 text-base font-semibold text-[#fff]"
                >
                    Confirm Address
                </Button>
            </div>
        </form>
    )
}
export default NewAddressForm

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/form/select/SelectWithActionButton'
import HelpCircle from '@/components/icons/helpCircle'
import { Location, NewAddress } from '@/queries/addresses/addresses'
import { useEffect, type FC } from 'react'
import { useForm } from 'react-hook-form'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'

interface NewAddressFormProps {
    postalAddress?: string
    location?: Location
}

const NewAddressForm: FC<NewAddressFormProps> = ({
    postalAddress,
    location,
}) => {
    const {
        register,
        getValues,
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm<NewAddress>()

    useEffect(() => {
        if (postalAddress) setValue('postalAddress', postalAddress)
    }, [postalAddress])

    return (
        <form className="grid grid-cols-12 gap-x-5 gap-y-8">
            <InputWithActionButton
                button={<HelpCircle height={20} width={20} />}
                className="col-span-12 w-full"
                placeholder="enter your Address"
                label="Delivery information"
                autoFocus
                {...register('postalAddress')}
            />
            <span className="col-span-12 text-[#3E5D66] text-sm ">
                The above address is entered based on your selected location
            </span>
            <Select {...register('cityId')}>
                <SelectTrigger
                    label="City"
                    className="col-span-6 w-full"
                    icon={<HelpCircle height={20} width={20} />}
                >
                    <SelectValue placeholder="City" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectItem value="est">
                            Eastern Standard Time (EST)
                        </SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Select {...register('stateId')}>
                <SelectTrigger
                    label="State"
                    className="col-span-6 w-full"
                    icon={<HelpCircle height={20} width={20} />}
                >
                    <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectItem value="est">
                            Eastern Standard Time (EST)
                        </SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Select {...register('countryId')}>
                <SelectTrigger
                    label="Country"
                    className="col-span-6 w-full"
                    icon={<HelpCircle height={20} width={20} />}
                >
                    <SelectValue className='placeholder:text-red-500' placeholder="Country" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectItem value="est">
                            Eastern Standard Time (EST)
                        </SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>

            <InputWithActionButton
                button={<HelpCircle height={20} width={20} />}
                className="col-span-6"
                placeholder="ZIP Code"
                label="ZIP Code"
                type="number"
                {...register('postalCode')}
            />
            <span className="col-span-12 font-bold text-[#212121] text-xl">Details of the Recipient</span>
            <InputWithActionButton
                button={<HelpCircle height={20} width={20} />}
                className="col-span-6"
                placeholder="Enter your full name"
                label="Name"
            />
            <InputWithActionButton
                button={<HelpCircle height={20} width={20} />}
                className="col-span-6"
                placeholder="Phone number"
                label="Phone number"
                type="tel"
            />
            <span className="col-span-12 flex flex-row items-center justify-start gap-2">
                <Checkbox className="" />I am the recipient myself
            </span>
            <Button
                type="button"
                className="col-span-12 h-12 rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff]"
            >
                Confirm Address
            </Button>
        </form>
    )
}
export default NewAddressForm

import MapWithSearch from '@/components/map/MapWithMarker'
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
import { Map } from 'iconsax-react'
import { useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'

type FormData = {
    country: string
    province: string
    city: string
    postalCode: string
    addressDetails: string
    name?: string
    phoneNumber?: string
    deliveryInstructions?: string
    label?: string
    setAsDefault: boolean
}

type AddNewAddressModalProps = {
    isOpen?: boolean
    onClose?: () => void
}

const AddNewAddressModal = ({ isOpen, onClose }: AddNewAddressModalProps) => {
    const [inputValue, setInputValue] = useState('')
    const [suggestions, setSuggestions] = useState<
        google.maps.places.AutocompletePrediction[]
    >([])

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value)
    }

    const handleSuggestionsChange = (
        suggestions: google.maps.places.AutocompletePrediction[]
    ) => {
        setSuggestions(suggestions)
    }

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            country: 'afghanistan',
            province: 'herat',
            city: 'herat',
        },
    })
    const [isRecipient, setIsRecipient] = useState<boolean>(false)

    const onSubmit: SubmitHandler<FormData> = (data) => {
        console.log(data)
    }

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="hidden space-y-4"
            >
                <div className="grid grid-cols-2 gap-4">
                    <FormField label="Country" error={errors.country}>
                        <Controller
                            name="country"
                            control={control}
                            rules={{ required: 'Country is required' }}
                            render={({ field }) => (
                                <Select
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Country" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="afghanistan">
                                            Afghanistan
                                        </SelectItem>
                                        <SelectItem value="other">
                                            Other
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            )}
                        />
                    </FormField>
                    <FormField label="Province" error={errors.province}>
                        <Controller
                            name="province"
                            control={control}
                            rules={{ required: 'Province is required' }}
                            render={({ field }) => (
                                <Select
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Province" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="herat">
                                            Herat
                                        </SelectItem>
                                        <SelectItem value="other">
                                            Other
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            )}
                        />
                    </FormField>
                    <FormField label="City" error={errors.city}>
                        <Controller
                            name="city"
                            control={control}
                            rules={{ required: 'City is required' }}
                            render={({ field }) => (
                                <Select
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select City" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="herat">
                                            Herat
                                        </SelectItem>
                                        <SelectItem value="other">
                                            Other
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            )}
                        />
                    </FormField>
                    <FormField label="Postal Code" error={errors.postalCode}>
                        <Input
                            {...register('postalCode', {
                                required: 'Postal Code is required',
                            })}
                            placeholder="Enter the Postal Code"
                        />
                    </FormField>
                </div>
                <FormField
                    label="Address Details"
                    error={errors.addressDetails}
                >
                    <Input
                        {...register('addressDetails', {
                            required: 'Address Details are required',
                        })}
                        placeholder="Enter details like House No., Street name, District, Area etc."
                    />
                </FormField>

                <a
                    href="#"
                    className="flex items-center gap-1 text-sm text-primary-600"
                >
                    <Map size={16} />
                    <span className="underline">
                        Place a Pin on Map for This Address
                    </span>
                </a>
                <div className="flex flex-col gap-4">
                    <p className="text-lg font-semibold text-grayscale-950">
                        Recipient Details
                    </p>

                    <label className="flex items-center gap-2">
                        <Checkbox
                            checked={isRecipient}
                            onCheckedChange={(checked) =>
                                setIsRecipient(!!checked)
                            }
                        />
                        <span className="text-grayscale-950">
                            I am the recipient
                        </span>
                    </label>
                    {!isRecipient && (
                        <div className="grid grid-cols-2 gap-4">
                            <FormField label="Name" error={errors.name}>
                                <Input
                                    {...register('name', {
                                        required: 'Name is required',
                                    })}
                                    placeholder="Enter Name"
                                />
                            </FormField>
                            <FormField
                                label="Phone Number"
                                error={errors.phoneNumber}
                            >
                                <Input
                                    {...register('phoneNumber', {
                                        required: 'Phone Number is required',
                                    })}
                                    placeholder="+93 xxx-xxx-xxx"
                                />
                            </FormField>
                        </div>
                    )}

                    <FormField
                        label="Delivery Instructions (Optional)"
                        error={errors.deliveryInstructions}
                    >
                        <Textarea
                            {...register('deliveryInstructions')}
                            placeholder="Provide detailed instructions for the delivery agent"
                        />
                    </FormField>
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            label="Label This Address"
                            error={errors.label}
                        >
                            <Controller
                                name="label"
                                control={control}
                                rules={{
                                    required: 'Label address is required',
                                }}
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        placeholder="Enter a label for this address"
                                    />
                                )}
                            />
                        </FormField>
                    </div>
                    <label className="flex items-center gap-2 text-sm text-grayscale-950">
                        <Checkbox {...register('setAsDefault')} />
                        Set this as my default address
                    </label>
                </div>
                <div className="flex justify-start gap-2">
                    <Button
                        variant="outline"
                        type="button"
                        onClick={onClose}
                        className="text-grayscale-700"
                    >
                        Cancel
                    </Button>
                    <Button type="submit">Add Address</Button>
                </div>
            </form>
            <div className="App">
                <h1>Google Map with Dynamic Marker and Search</h1>
                <div style={{ marginBottom: '16px' }}>
                    <input
                        type="text"
                        placeholder="Search for a location"
                        value={inputValue}
                        onChange={handleInputChange}
                        style={{
                            boxSizing: 'border-box',
                            border: '1px solid transparent',
                            width: '100%',
                            height: '40px',
                            padding: '0 12px',
                            borderRadius: '4px',
                            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.3)',
                            fontSize: '14px',
                            outline: 'none',
                            textOverflow: 'ellipses',
                        }}
                    />
                    <MapWithSearch
                        defaultCenter={{ lat: 40.7128, lng: -74.006 }} // New York
                        defaultZoom={10}
                        inputValue={inputValue}
                        onInputChange={setInputValue}
                        onSuggestionsChange={handleSuggestionsChange}
                    />
                    {/* Display suggestions */}
                    <ul>
                        {suggestions.map((suggestion, index) => (
                            <li
                                key={index}
                                onClick={() =>
                                    setInputValue(suggestion.description)
                                }
                            >
                                {suggestion.description}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    )
}

type FormFieldProps = {
    label: string
    error?: any
    children: React.ReactNode
}

const FormField = ({ label, error, children }: FormFieldProps) => (
    <label className="block">
        <p className="text-sm text-grayscale-950">{label}</p>
        {children}
        {error && <p className="text-sm text-red-500">{error.message}</p>}
    </label>
)

export default AddNewAddressModal

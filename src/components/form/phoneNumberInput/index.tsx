import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { CountryType } from '@/queries/addresses/addresses'
import { useTranslations } from 'next-intl'
import {
    forwardRef,
    InputHTMLAttributes,
    ReactNode,
    useEffect,
    useState
} from 'react'

export type PhoneNumberInputProps = {
    label?: string
    button?: ReactNode
    countries?: CountryType[]
    onChangeValue?: ({
        country,
        number,
    }: {
        number: string
        country: CountryType
    }) => void
    icon?: ReactNode
    error?: string
    className?: string
} & InputHTMLAttributes<HTMLInputElement>

const PhoneNumberInput = forwardRef<HTMLInputElement, PhoneNumberInputProps>(
    (
        {
            icon,
            required,
            label,
            onChangeValue = () => {},
            button,
            error,
            countries,
            className,
            ...rest
        },
        ref
    ) => {
        const t = useTranslations()
        const [country, setCountry] = useState<CountryType>()
        const [errorState, setErrorState] = useState<string | false>(false)
        const errorMessage = t('phone-valid')
        useEffect(() => {
            if (countries?.[0]) setCountry(countries[0])
        }, [countries])

        const handleChange = (number: string) => {
            if (
                country?.phoneValidation?.regex &&
                RegExp(country?.phoneValidation?.regex)?.test(
                    country.phonePrefix + number
                )
            ) {
                setErrorState(false)
                onChangeValue({ country, number })
            } else setErrorState(errorMessage)
        }

        return (
            <div
                className={cn('relative flex w-full flex-col gap-1', className)}
            >
                {label && (
                    <label className="text-sm font-medium text-[#3E5D66]">
                        {label}
                        {required && <span className="text-error-600">*</span>}
                    </label>
                )}
                <div className="flex w-full flex-row items-center gap-2 rounded-lg border border-[#ACC6CD] bg-white px-3">
                    <Select
                        value={country?.id}
                        onValueChange={(e) =>
                            setCountry(
                                countries?.filter((cu) => cu.id === e)?.[0]
                            )
                        }
                    >
                        <SelectTrigger className="w-44 border-none text-base text-grayscale-700">
                            <SelectValue placeholder="...." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {countries?.map((item) => (
                                    <SelectItem
                                        className="text-grayscale-700"
                                        value={item?.id}
                                    >{`${item?.countryCode} ${item?.phonePrefix}`}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <input
                        onChange={(e) => handleChange(e.target.value)}
                        className="h-10 w-full font-normal text-[#5F8D98] focus-within:outline-none"
                        type="tel"
                        placeholder={country?.phoneValidation?.placeHolder}
                        // ref={ref}
                        // {...rest}
                    />
                    {button}
                </div>
                {error && <span className="text-red-500">{error}</span>}
                {errorState && (
                    <span className="text-red-500">{errorState}</span>
                )}
            </div>
        )
    }
)

PhoneNumberInput.displayName = 'PhoneNumberInput'

export { PhoneNumberInput }

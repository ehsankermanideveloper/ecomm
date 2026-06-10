'use client'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { CountryType } from '@/queries/addresses/addresses'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { useQuery } from '@tanstack/react-query'
import { set } from 'date-fns'
import { useTranslations } from 'next-intl'
import {
    forwardRef,
    InputHTMLAttributes,
    ReactNode,
    useEffect,
    useState,
} from 'react'

export type PhoneNumberInputProps = {
    label?: string
    classNameLabel?: string
    button?: ReactNode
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
    classNameError?: string
    classNameInput?: string
    value?: string
    defaultValue?: string
    defaultPhonePrefix?: string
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
            value,
            className,
            classNameLabel,
            classNameError,
            defaultValue,
            defaultPhonePrefix = '+93',
            classNameInput,
            ...rest
        },
        ref
    ) => {
        const t = useTranslations()
        const [country, setCountry] = useState<CountryType>()
        const [number, setNumber] = useState<string>()
        const [errorState, setErrorState] = useState<string | false>(false)
        const errorMessage = t('phone-valid')
        const dir = useDir()

        console.log({ defaultPhonePrefix, defaultValue, number, country })

        const { data: countries, isSuccess } = useQuery({
            queryKey: ['countries'],
            queryFn: async (): Promise<Response<CountryType[]>> => {
                const response = await fetchWithAuth('/v1/locations/countries')
                return await response.json()
            },
        })

        useEffect(() => {
            if (defaultValue) {
                const rawValue = defaultValue?.trim() ?? ''
                setNumber(rawValue)
            }
        }, [defaultValue])

        useEffect(() => {
            if (defaultPhonePrefix) {
                const defaultCountry = countries?.result?.filter(
                    (item) => item.phonePrefix === defaultPhonePrefix
                )?.[0]

                if (defaultCountry) setCountry(defaultCountry)
            }
        }, [defaultPhonePrefix])

        useEffect(() => {
            if (isSuccess) {
                const defaultCountry = countries?.result?.filter(
                    (item) =>
                        item.countryCode === 'AF' || item?.countryCode === 'AFN'
                )?.[0]

                if (defaultCountry) setCountry(defaultCountry)
            }
        }, [isSuccess])

        const handleChange = (number: string) => {
            if (
                country?.phoneValidation?.regex &&
                RegExp(country?.phoneValidation?.regex)?.test(
                    country.phonePrefix + number
                )
            ) {
                setErrorState(false)
                onChangeValue?.({ country, number })
            } else setErrorState(errorMessage)
        }

        useEffect(() => {
            if (number && country) handleChange(number)
        }, [country, number])

        return (
            <div
                className={cn('relative flex w-full flex-col gap-1', className)}
            >
                {label && (
                    <Label
                        className={cn(
                            'text-sm font-semibold text-grayscale-700',
                            classNameLabel
                        )}
                    >
                        {label}
                        {required && <span className="text-error-600">*</span>}
                    </Label>
                )}
                <div
                    className={cn(
                        'flex w-full flex-row items-center rounded-lg border border-[#ACC6CD] bg-white pe-3',
                        classNameInput
                    )}
                    style={{ direction: 'ltr' }}
                >
                    <Select
                        value={country?.id}
                        onValueChange={(e) => {
                            const selected = countries?.result?.filter(
                                (cu) => cu.id === e
                            )?.[0]

                            if (selected) setCountry(selected)
                        }}
                        dir={dir}
                        name="phonePrefix"
                    >
                        <SelectTrigger className="w-40 border-none text-base text-grayscale-700">
                            <SelectValue placeholder="...." />
                        </SelectTrigger>
                        <SelectContent className="!z-[100]">
                            <SelectGroup className="">
                                {countries?.result?.map((item) => (
                                    <SelectItem
                                        key={item?.id}
                                        className="text-grayscale-700"
                                        value={item?.id}
                                    >{`${item?.countryCode} ${item?.phonePrefix}`}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>

                    <input
                        name="phoneNumber"
                        value={number}
                        onChange={(e) => setNumber(e.target.value)}
                        className="h-10 w-full font-normal text-grayscale-950 placeholder:text-[#5F8D98] focus-within:outline-none"
                        type="tel"
                        placeholder={country?.phoneValidation?.placeHolder}
                        // ref={ref}
                        // {...rest}
                    />
                    {button}
                </div>
                {error && (
                    <span className={cn('text-red-500', classNameError)}>
                        {error}
                    </span>
                )}
                {errorState && (
                    <span className="text-red-500">{errorState}</span>
                )}
            </div>
        )
    }
)

PhoneNumberInput.displayName = 'PhoneNumberInput'

export { PhoneNumberInput }

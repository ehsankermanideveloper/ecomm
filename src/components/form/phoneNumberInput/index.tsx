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
            disabled,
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
        const [internalNumber, setInternalNumber] = useState('')
        const [errorState, setErrorState] = useState<string | false>(false)
        const errorMessage = t('phone-valid')
        const dir = useDir()
        const isControlled = value !== undefined
        // const displayValue = isControlled
        //     ? (value ?? '')
        //     : internalNumber || defaultValue || ''

        const { data: countries } = useQuery({
            queryKey: ['countries'],
            queryFn: async (): Promise<Response<CountryType[]>> => {
                const response = await fetchWithAuth('/v1/locations/countries')
                return await response.json()
            },
        })

        useEffect(() => {
            if (!isControlled && defaultValue) {
                setInternalNumber(defaultValue.trim())
            } else if (value) {
                setInternalNumber(value)
            }
        }, [defaultValue, isControlled, value])

        useEffect(() => {
            if (!countries?.result?.length) return

            if (defaultPhonePrefix) {
                const matchedCountry = countries.result.find(
                    (item) => item.phonePrefix === defaultPhonePrefix
                )

                if (matchedCountry) {
                    setCountry(matchedCountry)
                    return
                }
            }

            const defaultCountry = countries.result.find(
                (item) =>
                    item.countryCode === 'AF' || item.countryCode === 'AFN'
            )

            if (defaultCountry) setCountry(defaultCountry)
        }, [defaultPhonePrefix, countries?.result])

        const propagateChange = (next: string) => {
            if (!country) return

            if (
                country.phoneValidation?.regex &&
                !RegExp(country.phoneValidation.regex).test(
                    country.phonePrefix + next
                )
            ) {
                setErrorState(errorMessage)
                return
            }

            setErrorState(false)
            onChangeValue?.({ country, number: next })
        }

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
                        disabled={disabled}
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
                        disabled={disabled}
                        name="phoneNumber"
                        value={internalNumber}
                        onChange={(e) => {
                            const next = e.target.value
                            setInternalNumber(next)
                            propagateChange(next)
                        }}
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

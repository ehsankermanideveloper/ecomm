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
import { useTranslations } from 'next-intl'
import {
    forwardRef,
    InputHTMLAttributes,
    ReactNode,
    useEffect,
    useMemo,
} from 'react'

export type PhoneNumberChange = {
    number: string
    country: CountryType
}

export type PhoneNumberInputProps = {
    label?: string
    classNameLabel?: string
    button?: ReactNode
    onChangeValue?: (value: PhoneNumberChange) => void
    onError?: (error?: string) => void
    icon?: ReactNode
    error?: string
    className?: string
    classNameError?: string
    classNameInput?: string
    value?: string
    defaultPhonePrefix?: string
    selectIconClassName?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'onError'>

const PhoneNumberInput = forwardRef<HTMLInputElement, PhoneNumberInputProps>(
    (
        {
            disabled,
            required,
            label,
            onChangeValue,
            onError,
            button,
            error,
            value,
            className,
            classNameLabel,
            classNameError,
            defaultPhonePrefix = '+93',
            classNameInput,
            selectIconClassName,
        },
        ref
    ) => {
        const t = useTranslations()
        const dir = useDir()
        const invalidMessage = t('phone-valid')

        const { data: countries } = useQuery({
            queryKey: ['countries'],
            queryFn: async (): Promise<Response<CountryType[]>> => {
                const response = await fetchWithAuth('/v1/locations/countries')
                return await response.json()
            },
        })

        const numberValue = value ?? ''

        const selectedCountry = useMemo(() => {
            const list = countries?.result
            if (!list?.length) return undefined

            const matchedByPrefix = list.find(
                (item) => item.phonePrefix === defaultPhonePrefix
            )
            if (matchedByPrefix) return matchedByPrefix

            return list.find(
                (item) =>
                    item.countryCode === 'AF' || item.countryCode === 'AFN'
            )
        }, [countries?.result, defaultPhonePrefix])

        const getValidationError = (
            phoneNumber: string,
            country?: CountryType
        ): string | undefined => {
            if (!country?.phoneValidation?.regex) return undefined

            const isValid = RegExp(country.phoneValidation.regex).test(
                country.phonePrefix + phoneNumber
            )
            return isValid ? undefined : invalidMessage
        }

        const propagate = (phoneNumber: string, country?: CountryType) => {
            const activeCountry = country ?? selectedCountry
            if (!activeCountry) return

            onError?.(getValidationError(phoneNumber, activeCountry))
            onChangeValue?.({ country: activeCountry, number: phoneNumber })
        }

        useEffect(() => {
            propagate(numberValue)
        }, [value])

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
                        value={selectedCountry?.id}
                        onValueChange={(id) => {
                            const selected = countries?.result?.find(
                                (item) => item.id === id
                            )

                            if (selected) propagate(numberValue, selected)
                        }}
                        dir={dir}
                        name="phonePrefix"
                    >
                        <SelectTrigger className="w-40 border-none text-base text-grayscale-700" iconClassName={selectIconClassName}>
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
                        ref={ref}
                        disabled={disabled}
                        name="phoneNumber"
                        value={numberValue}
                        onChange={(e) => propagate(e.target.value)}
                        className="h-10 w-full font-normal text-grayscale-950 placeholder:text-[#5F8D98] focus-within:outline-none"
                        type="tel"
                        placeholder={
                            selectedCountry?.phoneValidation?.placeHolder
                        }
                    />
                    {button}
                </div>
                {error && (
                    <span className={cn('text-red-500', classNameError)}>
                        {error}
                    </span>
                )}
            </div>
        )
    }
)

PhoneNumberInput.displayName = 'PhoneNumberInput'

export { PhoneNumberInput }

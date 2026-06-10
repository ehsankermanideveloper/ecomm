'use client'
import MapWithMarker from '@/components/map/MapWithMarker'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { LocationAdd, Map } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import GPSbutton from './GPSbutton'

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
    isRecipientMyself?: boolean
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
    addToCart?: boolean
}

const AddNewAddressModal = ({
    onClose,
    address,
    className,
    addToCart,
}: AddNewAddressModalProps) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const { userData } = useUserData()
    const dir = useDir()
    const lastName = userData?.lastName
    const firstName = userData?.firstName
    const phone = userData?.phone
    const [isPin, setIsPin] = useState(false)
    const [onFocus, setOnFocus] = useState(false)
    const [pinAddress, setPinAddress] = useState<LocationType | undefined>(
        undefined
    )
    const [pinAddressError, setPinAddressError] = useState<string | null>(null)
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
              isRecipientMyself: address?.isRecipientMyself,
          }
        : undefined

    const {
        cities,
        countries,
        states,
        getStates,
        getCities,
        updateAddress,
        newAddress,
    } = useAddresses()
    const { partialAddInfo, partialAddInfoPending } = useCartActions()
    const afghanistanPhoneValidation = countries?.find(
        (country) =>
            country?.countryCode === 'AFN' ||
            country?.countryCode === 'AF' ||
            country?.countryCode === 'AFG'
    )?.phoneValidation

    const form = useForm<CardAddress>({ defaultValues })
    const [isRecipient, setIsRecipient] = useState<boolean>(
        defaultValues?.isRecipientMyself ?? false
    )

    const onSubmit: SubmitHandler<CardAddress> = (data) => {
        // if (!pinAddress?.address) {
        //     setPinAddressError(t('address-pin-required'))
        //     toast.error(t('address-pin-required'))
        //     return
        // }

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
            location: pinAddress?.location?.lat
                ? {
                      latitude: pinAddress?.location?.lat,
                      longitude: pinAddress?.location?.lng,
                  }
                : undefined,
            postalCode,
            phone,
            name: name?.trim(),
            deliveryDescription,
            label: label?.trim(),
            isDefault,
            isRecipientMyself: isRecipient,
        }

        const handleSuccess = async () => {
            onClose?.()
        }

        if (addressId) {
            updateAddress.mutateAsync(
                { id: addressId, data: dataInsert },
                {
                    onSuccess: (res) => {
                        if (res?.success) handleSuccess()
                    },
                }
            )
        } else {
            addToCart
                ? partialAddInfo({ addressId, address: dataInsert }).then(
                      (res) => {
                          if (res?.success) handleSuccess()
                      }
                  )
                : newAddress.mutateAsync(
                      { ...dataInsert, type: 'user' },
                      {
                          onSuccess: (res) => {
                              if (res?.success) handleSuccess()
                          },
                      }
                  )
        }
    }

    useEffect(() => {
        if (!address?.id) return
        if (address?.country?.id) getStates(address.country.id)
        if (address?.state?.id) getCities(address.state.id)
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
    }, [address, getStates, getCities])

    useEffect(() => {
        if (isRecipient) {
            form.setValue('name', `${firstName} ${lastName}`.trim())
            form.setValue('phone', phone)
        }
    }, [isRecipient, firstName, lastName, phone])

    const handlePinAddressChange = (data: LocationType) => {
        setPinAddress(data)
        setPinAddressError(null)
        setDetailAddress((prev) => ({ ...prev, address: data.address }))
        setIsPin(false)
    }

    const onFocusScroll = (e: React.FocusEvent<HTMLElement>) => {
        setOnFocus(true)
        e.currentTarget.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }

    const isEditMode = Boolean(address?.id)
    const desktopTitle = isEditMode
        ? t('address-update')
        : t('address-add-new')

    const desktopHeaderIcon = (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600">
            <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-primary-100">
                <LocationAdd size="20" />
            </div>
        </div>
    )

    if (isPin)
        return (
            <div className="z-[100] h-full px-4">
                <MapWithMarker
                    city={
                        cities?.result?.filter(
                            (city) => city?.id === form.watch('cityId')
                        )?.[0]?.googleLocale ?? 'Herat, Afghanistan'
                    }
                    defaultAddress={
                        pinAddress?.address ??
                        `${detailAddress?.address || ''}, ${detailAddress?.city || ''}, ${detailAddress?.state || ''}, ${detailAddress?.country || ''}`
                    }
                    defaultLocation={pinAddress?.location}
                    onChangeValue={handlePinAddressChange}
                    backHandle={() => setIsPin(false)}
                />
            </div>
        )
    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className={cn(
                    'relative w-full h-full text-xs',
                    !isDesktop && 'flex h-full flex-col',
                    className
                )}
                noValidate
            >
                {isDesktop && <div className="mb-4">{desktopHeaderIcon}</div>}

                <div
                    className={cn(
                        'min-h-0 flex flex-col gap-4',
                        !isDesktop && 'flex-1 overflow-y-auto',
                        isDesktop && 'gap-2'
                    )}
                >
                    {isDesktop && (
                        <h2 className="text-lg font-bold text-black">
                            {desktopTitle}
                        </h2>
                    )}

                    <p className="text-sm font-medium text-grayscale-700">
                        {t('address-add-new-here')}
                    </p>

                    <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="countryId"
                        rules={{ required: t('country-require') as any }}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t('country')}</FormLabel>
                                <FormControl>
                                    <Select
                                        value={field.value}
                                        onValueChange={(value) => {
                                            field.onChange(value)
                                            getStates(value)
                                            setDetailAddress((prev) => ({
                                                ...prev,
                                                country: countries?.find(
                                                    (f) => f.id === value
                                                )?.name,
                                            }))
                                        }}
                                        dir={dir}
                                    >
                                        <SelectTrigger>
                                            <SelectValue
                                                placeholder={t(
                                                    'country-select'
                                                )}
                                            />
                                        </SelectTrigger>
                                        <SelectContent className="z-[101]">
                                            {countries?.map((country) => (
                                                <SelectItem
                                                    key={country.id}
                                                    value={country.id}
                                                >
                                                    {country.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="stateId"
                        rules={{ required: t('province-require') as any }}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t('province')}</FormLabel>
                                <FormControl>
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
                                                placeholder={t(
                                                    'province-select'
                                                )}
                                            />
                                        </SelectTrigger>
                                        <SelectContent className="z-[101]">
                                            {states?.result?.map((state) => (
                                                <SelectItem
                                                    key={state.id}
                                                    value={state.id}
                                                >
                                                    {state.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="cityId"
                        rules={{ required: t('city-require') as any }}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t('city')}</FormLabel>
                                <FormControl>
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
                                        <SelectContent className="z-[101]">
                                            {cities?.result?.map((city) => (
                                                <SelectItem
                                                    key={city.id}
                                                    value={city.id}
                                                >
                                                    {city.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="postalCode"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t('postal-code')}</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder={t(
                                            'postal-code-placeholder'
                                        )}
                                        onFocus={onFocusScroll}
                                        {...field}
                                        onBlur={() => {
                                            field.onBlur()
                                            setOnFocus(false)
                                        }}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    </div>

                    <FormField
                        control={form.control}
                        name="additionalForAddress"
                    rules={{
                        required: t('address-require-message') as any,
                    }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('address-details')}</FormLabel>
                            <FormControl>
                                <div className="relative flex items-center">
                                    <Input
                                        placeholder={t(
                                            'address-pin-placeholder'
                                        )}
                                        value={
                                            field.value ??
                                            detailAddress?.address ??
                                            ''
                                        }
                                        onChange={(e) => {
                                            field.onChange(e.target.value)
                                            setDetailAddress((prev) => ({
                                                ...prev,
                                                address: e.target.value,
                                            }))
                                            setPinAddressError(null)
                                        }}
                                        onBlur={() => setOnFocus(false)}
                                        onFocus={onFocusScroll}
                                    />
                                    <GPSbutton
                                        className="absolute end-2 hover:scale-105 hover:bg-transparent"
                                        onChangeValue={(value) => {
                                            setDetailAddress((prev) => ({
                                                ...prev,
                                                address: value,
                                            }))
                                            form?.setValue(
                                                'additionalForAddress',
                                                value
                                            )
                                            setPinAddressError(null)
                                        }}
                                    />
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {(detailAddress?.address || address?.postalAddress) && (
                    <div className="flex flex-col gap-1">
                        <button
                            type="button"
                            className="flex items-start gap-2 text-start text-sm text-primary-600 hover:underline"
                            onClick={() => setIsPin(true)}
                        >
                            <Map size={16} />
                            <span>
                                {pinAddress?.address || t('address-pin')}
                            </span>
                        </button>
                        {pinAddressError && (
                            <p className="text-sm text-red-500">
                                {pinAddressError}
                            </p>
                        )}
                    </div>
                )}

                <div className="space-y-4">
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

                    <div className="grid gap-4 lg:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="name"
                            rules={{ required: t('name-required') }}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('name')}</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder={t('name-placeholder')}
                                            disabled={isRecipient}
                                            className={cn(
                                                isRecipient &&
                                                    'bg-grayscale-50 text-grayscale-600'
                                            )}
                                            onFocus={onFocusScroll}
                                            {...field}
                                            onBlur={() => {
                                                field.onBlur()
                                                setOnFocus(false)
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="phone"
                            rules={{
                                required: t('phone-require'),
                                validate: (value) => {
                                    const rawValue = value?.trim() ?? ''
                                    const normalizedValue = rawValue
                                        .replace(/[۰-۹]/g, (d) =>
                                            String(d.charCodeAt(0) - 1776)
                                        )
                                        .replace(/[٠-٩]/g, (d) =>
                                            String(d.charCodeAt(0) - 1632)
                                        )
                                        .replace(/[\s-]/g, '')
                                    const afghanistanPhoneRegex =
                                        afghanistanPhoneValidation?.regex

                                    if (!afghanistanPhoneRegex)
                                        return t('phone-valid')
                                    return (
                                        RegExp(afghanistanPhoneRegex).test(
                                            normalizedValue
                                        ) ||
                                        (normalizedValue.startsWith('+93')
                                            ? t('phone-valid')
                                            : t('phone-valid-afghanistan'))
                                    )
                                },
                            }}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('phone-number')}</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder={`+93 ${afghanistanPhoneValidation?.placeHolder ?? '701234567'}`}
                                            disabled={isRecipient}
                                            className={cn(
                                                isRecipient &&
                                                    'bg-grayscale-50 text-grayscale-600'
                                            )}
                                            dir="ltr"
                                            {...field}
                                            onBlur={() => {
                                                field.onBlur()
                                                setOnFocus(false)
                                            }}
                                            onFocus={onFocusScroll}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="deliveryDescription"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    {t('delivery-instructions')}
                                </FormLabel>
                                <FormControl>
                                    <Textarea
                                        className="overflow-hidden"
                                        placeholder={t(
                                            'delivery-instructions-placeholder'
                                        )}
                                        onFocus={onFocusScroll}
                                        {...field}
                                        onBlur={() => {
                                            field.onBlur()
                                            setOnFocus(false)
                                        }}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="label"
                        // rules={{
                        //     required: t('address-label-require') as any,
                        // }}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t('address-label')}</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        placeholder={t(
                                            'address-label-placeholder'
                                        )}
                                        onFocus={onFocusScroll}
                                        onBlur={() => {
                                            field.onBlur()
                                            setOnFocus(false)
                                        }}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="isDefault"
                        render={({ field }) => (
                            <FormItem className="flex items-center gap-2 text-sm text-grayscale-950">
                                <FormControl>
                                    <Checkbox
                                        checked={!!field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                                <FormLabel className="m-0">
                                    {t('address-default')}
                                </FormLabel>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                </div>

                <div
                    className={cn(
                        'z-[101] flex gap-3 bg-white pt-4',
                        !isDesktop &&
                            'sticky bottom-0 border-t border-grayscale-100 p-4',
                        isDesktop && 'justify-start pb-2'
                    )}
                >
                    <Button
                        variant="outline"
                        type="button"
                        onClick={onClose}
                        className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                    >
                        {t('cancel')}
                    </Button>
                    <Button
                        type="submit"
                        loading={
                            updateAddress?.isPending ||
                            partialAddInfoPending ||
                            newAddress?.isPending
                        }
                        disabled={
                            updateAddress?.isPending ||
                            partialAddInfoPending ||
                            newAddress?.isPending
                        }
                        className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                    >
                        {updateAddress?.isPending || partialAddInfoPending
                            ? t('saving')
                            : address
                              ? t('address-update')
                              : t('address-add')}
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export default AddNewAddressModal

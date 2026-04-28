'use client'

import { Button } from '@/components/ui/button'
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from '@/components/ui/combobox'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import useUserData from '@/queries/user/useUserData'
import { Location } from 'iconsax-react'
import { Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    type FC,
} from 'react'
import { fetchLocationStrategies } from '../api'
import { setCustomerCityIdCookie } from '../cookie'
import { CityCacheItem } from '../types'
import { useCitiesCache } from '../hooks/useCitiesCache'
import { useCustomerCityId } from '../hooks/useCustomerCityId'
import { SearchableSelect } from '@/components/form/searchableSelect'

interface SelectLocationContentProps {
    handleClose: () => void
}

type LocationSelection =
    | { type: 'address'; id: string }
    | { type: 'city'; city: CityCacheItem }

function formatAddressLine(address: AddressType): string {
    const parts = [
        address.postalAddress,
        address.additionalForAddress,
        address.city?.name,
        address.state?.name,
        address.country?.name,
        address.postalCode,
    ].filter(Boolean)
    return parts.join(', ')
}

const SelectLocationContent: FC<SelectLocationContentProps> = ({
    handleClose,
}) => {
    const { user } = useUserData()
    const { addresses: addressesResponse, isAddressesPending } = useAddresses()
    const cityIdFromCookie = useCustomerCityId()

    const t = useTranslations()
    const [search, setSearch] = useState('')
    const [searchText, setSearchText] = useState('')
    const [showSuggestion, setShowSuggestion] = useState<boolean>(false)
    const [selection, setSelection] = useState<LocationSelection | null>(null)
    const [useCurrentLocationLoading, setUseCurrentLocationLoading] =
        useState(false)
    const didInitSelectionRef = useRef(false)

    const { data: cities = [], isPending: isCitiesLoading } = useCitiesCache()

    const addressList = useMemo(
        () => addressesResponse?.result ?? [],
        [addressesResponse?.result]
    )

    const sortedAddresses = useMemo(() => {
        const list = [...addressList]
        list.sort((a, b) => {
            if (a.isDefault && !b.isDefault) return -1
            if (!a.isDefault && b.isDefault) return 1
            return 0
        })
        return list
    }, [addressList])

    const showSavedAddresses = Boolean(user && sortedAddresses.length > 0)

    const filteredCities = useMemo(() => {
        const q = searchText.trim().toLowerCase()
        if (!q || q?.length == 0) return cities
        return cities.filter((c) => c.name.toLowerCase().includes(q))
    }, [cities, searchText])

    /** Once: prime selection from default address or cookie city (typing clears selection without re-init). */
    useEffect(() => {
        if (didInitSelectionRef.current) return
        if (user && isAddressesPending) return

        if (showSavedAddresses) {
            if (sortedAddresses.length === 0) return
            const preferred =
                sortedAddresses.find((a) => a.isDefault) ??
                sortedAddresses.find((a) => a.city.id === cityIdFromCookie) ??
                sortedAddresses[0]
            setSelection({ type: 'address', id: preferred.id })
            didInitSelectionRef.current = true
            return
        }

        if (!cityIdFromCookie || cities.length === 0) {
            didInitSelectionRef.current = true
            return
        }
        const city = cities.find((c) => c.id === cityIdFromCookie)
        if (city) {
            setSelection({ type: 'city', city })
            setSearch(city.name)
        }
        didInitSelectionRef.current = true
    }, [
        user,
        isAddressesPending,
        showSavedAddresses,
        sortedAddresses,
        cityIdFromCookie,
        cities,
    ])

    const applyCityIdAndClose = useCallback(
        (cityId: string) => {
            setCustomerCityIdCookie(cityId)
            handleClose()
        },
        [handleClose]
    )

    const fillFieldFromCurrentLocation = useCallback(
        async (lat: number, lon: number) => {
            setUseCurrentLocationLoading(true)
            try {
                const response = await fetchLocationStrategies({ lat, lon })
                if (
                    response.success &&
                    response.result?.resolvedLocation?.city
                ) {
                    const city = response.result.resolvedLocation.city
                    const item: CityCacheItem = { id: city.id, name: city.name }
                    setSelection({ type: 'city', city: item })
                    setSearch(city.name)
                }
            } finally {
                setUseCurrentLocationLoading(false)
            }
        },
        []
    )

    const handleUseCurrentLocation = useCallback(() => {
        if (!('geolocation' in navigator)) return
        navigator.geolocation.getCurrentPosition(
            (position) => {
                fillFieldFromCurrentLocation(
                    position.coords.latitude,
                    position.coords.longitude
                )
            },
            () => setUseCurrentLocationLoading(false),
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        )
    }, [fillFieldFromCurrentLocation])

    const handleUpdate = useCallback(() => {
        if (!selection) return
        if (selection.type === 'address') {
            const addr = sortedAddresses.find((a) => a.id === selection.id)
            if (addr?.city?.id) applyCityIdAndClose(addr.city.id)
            return
        }
        if (selection.city.id) applyCityIdAndClose(selection.city.id)
    }, [selection, sortedAddresses, applyCityIdAndClose])

    const modalTitle = showSavedAddresses
        ? t('select-delivery-address-title')
        : t('choose-city-modal-title')

    const primaryLabel = showSavedAddresses
        ? t('location-select-address')
        : t('location-update')

    const canSubmit = Boolean(
        selection?.type === 'address'
            ? sortedAddresses.find((a) => a.id === selection.id)?.city?.id
            : selection?.type === 'city' && selection.city.id
    )

    const onSearchChange = (value: string) => {
        console.log({ value })
        setSearchText(value)
        setSearch(value)
        // setSelection(null)
    }

    const onPickCity = (city: CityCacheItem) => {
        setShowSuggestion(false)
        setSelection({ type: 'city', city })
        setSearch(city.name)
    }

    const onAddressRadioChange = (addressId: string) => {
        setSelection({ type: 'address', id: addressId })
    }

    const citySearchBlock = (
        <>
            <div className="flex flex-col gap-2">
                <Label htmlFor="location-search">
                    {t('choose-location-field-label')}
                </Label>
                <Combobox
                    items={filteredCities}
                    value={search}
                    onValueChange={onSearchChange}
                    isLoading={isCitiesLoading}
                    className="rounded-xl border border-grayscale-300 bg-white text-grayscale-900"
                >
                    {showSuggestion ? (
                        <ComboboxInput
                            id="location-search"
                            placeholder={t('province-city-placeholder')}
                            onFocus={() => {
                                setShowSuggestion(true)
                            }}
                            value={searchText}
                            onBlur={() => {
                                setTimeout(() => {
                                    setSearchText('')
                                    setShowSuggestion(false)
                                }, 120)
                            }}
                            className="h-11 bg-white text-sm text-grayscale-900 placeholder:text-grayscale-500"
                        />
                    ) : (
                        <ComboboxInput
                            id="location-search"
                            placeholder={t('province-city-placeholder')}
                            onFocus={() => setShowSuggestion(true)}
                            value={search}
                            onBlur={() => {
                                setTimeout(() => setShowSuggestion(false), 120)
                            }}
                            className="h-11 bg-white text-sm text-grayscale-900 placeholder:text-grayscale-500"
                        />
                    )}
                    {showSuggestion && (
                        <ComboboxContent className="mt-3 rounded-2xl border-0 p-3">
                            <ComboboxEmpty className="text-sm text-grayscale-500">
                                {t('province-city-placeholder')}
                            </ComboboxEmpty>
                            <ComboboxList className="max-h-48 bg-white">
                                {(city: CityCacheItem) => (
                                    <ComboboxItem
                                        key={city.id}
                                        value={city.name}
                                        onSelect={() => onPickCity(city)}
                                        className={cn(
                                            'rounded-xl bg-white p-1 py-2 text-grayscale-950 data-[selected=true]:bg-white data-[selected=true]:text-grayscale-950',
                                            selection?.type === 'city' &&
                                                selection.city.id === city.id &&
                                                'data-[selected=true]:bg-white'
                                        )}
                                    >
                                        {city.name}
                                    </ComboboxItem>
                                )}
                            </ComboboxList>
                        </ComboboxContent>
                    )}
                </Combobox>
            </div>

            <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={useCurrentLocationLoading}
                className="flex items-center gap-2 text-primary-600 hover:underline disabled:opacity-60"
            >
                {useCurrentLocationLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                    <Location className="h-4 w-4" />
                )}
                {t('use-current-location')}
            </button>
        </>
    )

    return (
        <div className="relative flex min-h-[500px] flex-col gap-4 bg-white p-4 pe-8">
            <div className="flex flex-col gap-1">
                <h2 className="text-base font-semibold text-grayscale-950">
                    {modalTitle}
                </h2>
                <p className="text-xs text-grayscale-600">
                    {t('select-location-subtitle')}
                </p>
            </div>

            {showSavedAddresses && (
                <>
                    <RadioGroup
                        value={
                            selection?.type === 'address' ? selection.id : ''
                        }
                        onValueChange={onAddressRadioChange}
                        className="grid max-h-[60vh] gap-3 overflow-y-auto"
                    >
                        {sortedAddresses.map((address) => {
                            const title = address.label ?? address.name
                            const line = formatAddressLine(address)
                            return (
                                <label
                                    key={address.id}
                                    htmlFor={`addr-${address.id}`}
                                    className={cn(
                                        'flex cursor-pointer gap-3 rounded-xl border border-grayscale-200 p-4 transition-colors hover:border-grayscale-300',
                                        selection?.type === 'address' &&
                                            selection.id === address.id &&
                                            'border-primary-600 ring-1 ring-primary-600'
                                    )}
                                >
                                    <RadioGroupItem
                                        value={address.id}
                                        id={`addr-${address.id}`}
                                        className="mt-1 shrink-0"
                                    />
                                    <div className="min-w-0 flex-1 space-y-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-semibold text-grayscale-950">
                                                {title}
                                            </span>
                                            {address.isDefault && (
                                                <span className="rounded-full bg-success-50 px-2 py-0.5 text-xs font-semibold text-success-700">
                                                    {t('default')}
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-start gap-2 text-sm text-grayscale-700">
                                            <Location className="mt-0.5 h-4 w-4 shrink-0" />
                                            <span className="break-words">
                                                {line}
                                            </span>
                                        </div>
                                    </div>
                                </label>
                            )
                        })}
                    </RadioGroup>

                    <div className="relative flex items-center gap-3 py-1">
                        <span className="h-px flex-1 bg-grayscale-200" />
                        <span className="shrink-0 text-sm text-grayscale-500">
                            {t('or-separator')}
                        </span>
                        <span className="h-px flex-1 bg-grayscale-200" />
                    </div>
                </>
            )}
            <div className="flex flex-col gap-3">
                <p className="text-base font-semibold text-grayscale-950">
                    {t('choose-different-location')}
                </p>

                <SearchableSelect
                    value={cityIdFromCookie}
                    onChange={(city) => onSearchChange(city)}
                    options={cities?.map((city) => {
                        return { label: city?.name, value: city?.id }
                    })}
                />
            </div>

            <div className="mt-auto flex flex-col pt-4">
                <Button
                    type="button"
                    onClick={handleUpdate}
                    disabled={!canSubmit}
                    className="w-full"
                >
                    {primaryLabel}
                </Button>
            </div>
        </div>
    )
}

export default SelectLocationContent

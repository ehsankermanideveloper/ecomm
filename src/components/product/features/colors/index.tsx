'use client'

import useUrl from '@/hooks/useUrl'
import useProductData from '@/queries/product/useProductData'
import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { AttributesProps } from '../../type'

type Props = {
    fieldId: string
    optionId: string[]
    value: string[]
    field: {
        name: string
        fieldName: string
    }
}

export default function FeatureColors({
    value,
    field,
    fieldId,
    index = 0,
}: AttributesProps) {
    const searchParams = useSearchParams()
    const url = useUrl()
    const { push } = useRouter()

    const { selectedInstance, availableAttributes } = useProductData()

    const fieldSuggest = selectedInstance?.fieldsValue?.find(
        (v) => v.fieldId === fieldId
    )

    const fieldValue = searchParams.get(`attributes[${index}][v]`) || ''

    const isSelected = (value: string) => {
        if (value === fieldValue) return true
        return false
    }

    const selectedIndex = useMemo(() => {
        return value?.findIndex((item) => item.value === fieldValue)
    }, [value, fieldValue, index])

    const selectedValue = useMemo(() => {
        return selectedIndex !== -1
            ? value?.[selectedIndex]?.name
            : fieldSuggest?.options?.[0]?.name
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedIndex, value, index])

    const createURL = (selectedItem: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set(`attributes[${index}][f]`, field.fieldName)
        params.set(`attributes[${index}][v]`, selectedItem)
        return `${url}?${params.toString()}`
    }

    const handleClick = (item: string) => {
        const newURL = createURL(item)
        push(newURL, { scroll: false })
    }

    if (!value || value?.length === 0 || !field?.name) {
        return null
    }

    return (
        <div className="mt-6 px-4">
            <div className="flex items-center gap-1 text-lg text-black">
                <span className="font-bold">{field?.name}:</span>

                <span className="inline-block min-w-10 font-normal capitalize">
                    {selectedValue}
                </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
                {value?.map((item) => {
                    const available = availableAttributes[index]?.includes(
                        item.value
                    )

                    if (isSelected(item?.value) && !available) {
                        handleClick('')
                    }
                    return (
                        <button
                            disabled={!available}
                            style={
                                available
                                    ? { opacity: '100%' }
                                    : { opacity: '40%' }
                            }
                            type="button"
                            aria-label={item?.value}
                            key={`product-color-${item?.value}`}
                            className={`relative rounded-2xl border bg-white p-2 transition-colors duration-200 ${
                                isSelected(item?.value)
                                    ? 'border-primary-600'
                                    : 'border-grayscale-200'
                            }`}
                            onClick={() => handleClick(item?.value)}
                        >
                            <div
                                className="shadow-xl/20 aspect-square w-12 overflow-hidden rounded-full"
                                style={{
                                    backgroundColor: item.value,
                                }}
                            />
                            {!available && (
                                <>
                                    <div className="absolute left-0 top-[50%] h-[1px] w-full rotate-45 bg-grayscale-800" />
                                    <div className="absolute left-0 top-[50%] h-[1px] w-full -rotate-45 bg-grayscale-800" />
                                </>
                            )}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

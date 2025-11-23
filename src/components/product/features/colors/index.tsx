'use client'

import useProductData from '@/queries/product/useProductData'
import { useEffect, useMemo, useRef } from 'react'
import { AttributesProps } from '../../type'
import { cn } from '@/lib/utils'

export default function FeatureColors({
    value,
    field,
    fieldId,
    index = 0,
}: AttributesProps) {
    const optionRef = useRef<HTMLDivElement>(null)

    const {
        defaultInstance,
        selectedInstance,
        availableAttributes,
        optionValue,
        optionErrors,
        setFiledValue,
    } = useProductData()

    const fieldSuggest = selectedInstance?.fieldsValue?.find(
        (v) => v.fieldId === fieldId
    )
    const error = optionErrors[index]

    useEffect(() => {
        if (error)
            optionRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            })
    }, [optionErrors])

    const fieldValue = optionValue?.[index] || ''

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

    const handleDeSelect = () => {
        setFiledValue({ index, value: '', name: fieldId })
    }
    const handleSelect = (item: string) => {
        setFiledValue({ index, value: item, name: fieldId })
    }

    useEffect(() => {
        const defaultValue = defaultInstance?.fieldsValue?.filter(
            (item) => item?.fieldId === fieldId
        )?.[0]?.options?.[0]?.value

        if (defaultValue) handleSelect(defaultValue)
    }, [defaultInstance])

    if (!value || value?.length === 0 || !field?.name) {
        return null
    }

    return (
        <div className="" ref={optionRef}>
            <div className="flex items-center gap-1 text-lg text-black">
                <span className="font-normal text-grayscale-700">
                    {field?.name}:
                </span>

                <span className="inline-block min-w-10 font-normal capitalize">
                    {selectedValue}
                </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-3">
                {value?.map((item) => {
                    const available = availableAttributes[index]?.includes(
                        item.value
                    )

                    if (isSelected(item?.value) && !available) {
                        handleDeSelect()
                    }
                    return (
                        <button
                            key={item.value}
                            disabled={!available}
                            type="button"
                            aria-label={item?.value}
                            className={cn(
                                'relative flex items-center justify-center rounded-xl border border-grayscale-200 bg-base-white p-2',
                                {
                                    'border-primary-600 bg-primary-50':
                                        isSelected(item?.value),
                                    'bg-grayscale-100 opacity-90': !available,
                                    'border-error-600': error,
                                }
                            )}
                            onClick={() => {
                                if (isSelected(item?.value)) handleDeSelect()
                                else handleSelect(item?.value)
                            }}
                        >
                            <div
                                className="h-10 w-10 rounded-full shadow-xs"
                                style={{ background: item?.value }}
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

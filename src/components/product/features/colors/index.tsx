'use client'

import useProductData from '@/queries/product/useProductData'
import { useEffect, useMemo, useRef } from 'react'
import { AttributesProps } from '../../type'
import { cn } from '@/lib/utils'
import { BsCheck2 } from 'react-icons/bs'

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

    console.log({ value, field, fieldId })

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

    const isLightColor = (colorCode: string) => {
        const color = colorCode.slice(1)
        const r = parseInt(color.slice(0, 2), 16)
        const g = parseInt(color.slice(2, 4), 16)
        const b = parseInt(color.slice(4, 6), 16)
        const brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b

        return brightness > 127.5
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
                        <div key={item.value} className='p-[3px] bg-transparent border-[2px] border-grayscale-300 rounded-2xl'>
                        <button
                            disabled={!available}
                            style={{
                                opacity: available ? '100%' : '40%',
                                background: item?.value,
                            }}
                            type="button"
                            aria-label={item?.value}
                            key={`product-color-${item?.value}`}
                            className={cn(
                                `relative flex h-10 w-10 flex-row items-center justify-center rounded-full border bg-white p-0 transition-colors duration-200 ${
                                    isSelected(item?.value)
                                        ? 'border-primary-600'
                                        : 'border-grayscale-200'
                                }`,
                                error && 'border-error-600'
                            )}
                            onClick={() => {
                                if (isSelected(item?.value)) handleDeSelect()
                                else handleSelect(item?.value)
                            }}
                        >
                            {isSelected(item?.value) && (
                                <BsCheck2
                                    size={28}
                                    style={{
                                        color: isLightColor(item?.value)
                                            ? '#000'
                                            : '#fff',
                                    }}
                                    className="text-white"
                                />
                            )}

                            {!available && (
                                <>
                                    <div className="absolute left-0 top-[50%] h-[1px] w-full rotate-45 bg-grayscale-800" />
                                    <div className="absolute left-0 top-[50%] h-[1px] w-full -rotate-45 bg-grayscale-800" />
                                </>
                            )}
                        </button>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

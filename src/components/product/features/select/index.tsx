'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import useProductData from '@/queries/product/useProductData'
import { AttributesProps } from '../../type'
import { useEffect, useRef } from 'react'

export default function FeatureSelect({
    value,
    field,
    fieldId,
    index = 0,
}: AttributesProps) {
    const optionRef = useRef<HTMLDivElement>(null)

    const {
        defaultInstance,
        availableAttributes,
        setFiledValue,
        optionValue,
        optionErrors,
    } = useProductData()

    const fieldValue = optionValue?.[index] || ''
    const error = optionErrors[index]

    useEffect(() => {
        if (error)
            optionRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            })
    }, [optionErrors])

    const selectedValue = (value: string) => {
        if (value === fieldValue) return true
        return false
    }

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

    if (!value || value.length === 0 || !field?.name) {
        return null
    }

    console.log({ optionValue, value})

    const textValue=()=>{
       return value?.filter(item=>item?.value===fieldValue)?.[0]?.name
    }

    return (
        value?.length && (
            <div className="mt-6 text-base" ref={optionRef}>
                <div className="flex items-center gap-1 text-lg text-black">
                    <span className="font-medium text-grayscale-700">
                        {field?.name}:
                    </span>
                    <span className="inline-block min-w-10 font-bold text-grayscale-950">
                        {textValue()}
                    </span>
                </div>

                <div className="flex gap-3 px-1 py-5 lg:mt-5 lg:flex-wrap lg:p-0">
                    {value?.map((item) => {
                        const available = availableAttributes[index]?.includes(
                            item.value
                        )

                        if (selectedValue(item?.value) && !available) {
                            handleDeSelect()
                        }

                        return (
                            <Button
                                style={
                                    available
                                        ? { opacity: '100%' }
                                        : { opacity: '40%' }
                                }
                                disabled={!available}
                                type="button"
                                aria-label={item?.value}
                                variant={'outline'}
                                key={`product-size-${item?.value}`}
                                className={cn(
                                    `relative w-min rounded-lg border text-lg font-medium`,
                                    !selectedValue(item?.value)
                                        ? ''
                                        : 'border-primary-500',
                                    !available && 'line-through',
                                    error && 'border-error-600'
                                )}
                                onClick={() => {
                                    if (selectedValue(item?.value))
                                        handleDeSelect()
                                    else handleSelect(item?.value)
                                }}
                            >
                                {item?.name}
                            </Button>
                        )
                    })}
                </div>
            </div>
        )
    )
}

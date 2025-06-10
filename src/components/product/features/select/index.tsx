'use client'

import useUrl from '@/hooks/useUrl'
import useProductData from '@/queries/product/useProductData'
import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { AttributesProps } from '../../type'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function FeatureSelect({
    value,
    field,
    fieldId,
    index = 0,
}: AttributesProps) {
    const url = useUrl()
    const { push } = useRouter()

    const searchParams = useSearchParams()

    const { availableAttributes } = useProductData()

    const fieldValue = searchParams.get(`attributes[${index}][v]`) || ''

    const createURL = (selectedItem: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set(`attributes[${index}][f]`, field?.fieldName)
        params.set(`attributes[${index}][v]`, selectedItem)
        return `${url}?${params.toString()}`
    }

    const selectedValue = (value: string) => {
        if (value === fieldValue) return true
        return false
    }

    const handleClick = (item: string) => {
        const newURL = createURL(item)
        push(newURL, { scroll: false })
    }

    if (!value || value.length === 0 || !field?.name) {
        return null
    }

    return (
        value?.length && (
            <div className="mt-6 px-4 text-base">
                <div className="flex items-center gap-1 text-lg text-black">
                    <span className="font-medium text-grayscale-700">
                        {field?.name}:
                    </span>
                    <span className="inline-block min-w-10 font-bold text-grayscale-950">
                        {fieldValue}
                    </span>
                </div>

                <div className="flex gap-3 px-1 py-5 lg:mt-5 lg:flex-wrap lg:p-0">
                    {value?.map((item) => {
                        const available = availableAttributes[index]?.includes(
                            item.value
                        )

                        if (selectedValue(item?.value) && !available) {
                            handleClick('')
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
                                    !available && 'line-through'
                                )}
                                onClick={() => handleClick(item?.value)}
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

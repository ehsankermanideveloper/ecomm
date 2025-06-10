'use client'
import {
    AttributesProps,
    InstancesProps,
    Product,
    SuggestedInstanceProps,
} from '@/components/product/type'
import { useQuery } from '@tanstack/react-query'
import { useParams, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import {
    clearOptions,
    setError,
    setOption,
} from '@/redux/product/productOptionsSlice'

type Props = {
    value?: string
    field?: string
}
export type GetProductBySlugResult = {
    product: Product
    instances: InstancesProps[]
    attributes: AttributesProps[]
    suggestedProductInstances: SuggestedInstanceProps[]
}
const getProductBySlug = async (
    slug: string
): Promise<Response<GetProductBySlugResult>> => {
    const response = await fetchWithAuth(`/v1/market/product/by-slug/${slug}`)
    return response.json()
}

function getAvailableAttributeValuesByLevel(
    instances: SuggestedInstanceProps[],
    optionField: (string | null | undefined)[],
    optionValue: (string | null | undefined)[]
): Record<number, string[]> {
    const availableAttributes: Record<number, string[]> = {}
    let filteredInstances = [...instances]

    for (let level = 0; level < 3; level++) {
        const fieldName = optionField[level]

        const valuesSet = new Set<string>()

        filteredInstances.forEach((instance) => {
            instance.fieldsValue.forEach((fv) => {
                if (!fieldName) {
                    valuesSet.add(fv.options[0].value)
                } else if (
                    fv.field.fieldName === fieldName &&
                    fv.options?.[0]?.value
                ) {
                    valuesSet.add(fv.options[0].value)
                }
            })
        })

        availableAttributes[level] = Array.from(valuesSet)

        const selectedValue = optionValue[level]

        if (selectedValue) {
            filteredInstances = filteredInstances.filter((instance) =>
                instance.fieldsValue.some(
                    (fv) =>
                        fv.field.fieldName === fieldName &&
                        fv.options?.[0]?.value === selectedValue
                )
            )
        } else {
            filteredInstances = [...instances]
        }
    }

    return availableAttributes
}

export default function useProductData() {
    const dispatch = useDispatch()

    const { slug } = useParams()

    const optionField = useSelector(
        (state: RootState) => state.productOption?.optionField
    )
    const optionErrors = useSelector(
        (state: RootState) => state.productOption?.error
    )
    const optionValue = useSelector(
        (state: RootState) => state.productOption?.optionValue
    )

    const { data, isLoading, isError } = useQuery({
        queryKey: [slug],
        refetchOnMount: false,
        queryFn: async () => await getProductBySlug(slug as string),
    })

    const clearSelectedOptions = () => {
        dispatch(clearOptions())
    }

    const selectedInstances = useMemo(() => {
        if (!data?.result?.suggestedProductInstances) return []

        let result = data.result.suggestedProductInstances

        for (let i = 0; i < optionField.length; i++) {
            if (optionField[i] && optionValue[i]) {
                result = result.filter((instance) =>
                    instance.fieldsValue.some(
                        (fv) =>
                            fv.field.fieldName === optionField[i] &&
                            fv.options?.[0]?.value === optionValue[i]
                    )
                )
            }
        }

        return result
    }, [
        data?.result?.suggestedProductInstances,
        optionField.join(),
        optionValue.join(),
    ])

    const availableAttributes = useMemo(() => {
        if (!data?.result) return {}

        return getAvailableAttributeValuesByLevel(
            data?.result?.suggestedProductInstances || [],
            optionField,
            optionValue
        )
    }, [data?.result, optionField, optionValue])

    const selectedInstance = selectedInstances[0]
    const sellers = selectedInstances.slice(1)

    const setFiledValue = ({
        index,
        name,
        value,
    }: {
        index: number
        value: string
        name: string
    }) => {
        dispatch(setOption({ index, name, value }))
    }

    const canAddToCart = (): boolean => {
        if (
            data?.result?.product.isSimpleProduct ||
            data?.result?.attributes.length ===
                optionValue.filter((item) => !!item).length
        )
            return true
        else {
            [1,2,3,4,5,6].map((_, index) => {
                if (!optionValue?.[index])
                    dispatch(
                        setError({ index, message: 'Must Select Option!!!' })
                    )
            })
            return false
        }
    }
    console.log({ optionErrors })

    return {
        product: data?.result?.product,
        instances: data?.result?.instances,
        attributes: data?.result?.attributes,
        suggestedInstance: selectedInstance,
        selectedProducts: sellers,
        sellers: sellers,
        isLoading,
        isError,
        selectedInstances,
        availableAttributes,
        selectedInstance,
        setFiledValue,
        optionField,
        optionValue,
        canAddToCart,
        clearSelectedOptions,
        optionErrors,
    }
}

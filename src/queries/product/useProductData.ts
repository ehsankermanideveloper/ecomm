'use client'
import {
    AttributesProps,
    InstancesProps,
    Product,
    SuggestedInstanceProps,
} from '@/components/product/type'
import {
    clearOptions,
    setError,
    setOption,
    setProduct,
} from '@/redux/product/productOptionsSlice'
import { RootState } from '@/redux/store'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import fetchWithAuthWithoutTranslate from '../fetchWithAuth/fetchWithAuth&WithoutTranslate'
import { Response } from '../types'

export type GetProductBySlugResult = {
    product: Product
    instances: InstancesProps[]
    attributes: AttributesProps[]
    suggestedProductInstances: SuggestedInstanceProps[]
}

type GetProductBySlugClientResult = {
    product: {
        isSimpleProduct: boolean
    }

    attributes: AttributesProps[]
    suggestedProductInstances: Pick<
        SuggestedInstanceProps,
        | 'fieldsValue'
        | 'formattedPrice'
        | 'amount'
        | 'slug'
        | 'uniqueSlug'
        | 'id'
    >[]
}
export const getProductBySlugClient = async (
    slug: string
): Promise<Response<GetProductBySlugClientResult>> => {
    const response = await fetchWithAuthWithoutTranslate(
        `/v1/market/product/base-info/${slug}`
    )
    return response.json()
}

function getAvailableAttributeValuesByLevel(
    instances: GetProductBySlugClientResult['suggestedProductInstances'],
    optionField: (string | null | undefined)[],
    optionValue: (string | null | undefined)[]
): Record<number, string[]> {
    const availableAttributes: Record<number, string[]> = {}
    let filteredInstances = [...instances]

    for (let level = 0; level < 20; level++) {
        const fieldId = optionField[level]

        const valuesSet = new Set<string>()

        filteredInstances?.forEach((instance) => {
            instance?.fieldsValue?.forEach((fv) => {
                if (!fieldId) {
                    valuesSet.add(fv?.options?.[0]?.value)
                } else if (fv?.fieldId === fieldId && fv?.options?.[0]?.value) {
                    valuesSet.add(fv?.options?.[0]?.value)
                }
            })
        })

        availableAttributes[level] = Array.from(valuesSet)

        const selectedValue = optionValue[level]

        if (selectedValue) {
            filteredInstances = filteredInstances?.filter((instance) =>
                instance?.fieldsValue?.some(
                    (fv) =>
                        fv?.fieldId === fieldId &&
                        fv?.options?.[0]?.value === selectedValue
                )
            )
        } else {
            filteredInstances = [...instances]
        }
    }

    return availableAttributes
}

export default function useProductData(productSSR?: GetProductBySlugResult) {
    const dispatch = useDispatch()
    const { slug } = useParams()

    useEffect(() => {
        if (productSSR) dispatch(setProduct(productSSR))
    }, [productSSR, slug])

    const optionField = useSelector(
        (state: RootState) => state?.productOption?.optionField
    )
    const optionErrors = useSelector(
        (state: RootState) => state?.productOption?.error
    )
    const optionValue = useSelector(
        (state: RootState) => state?.productOption?.optionValue
    )
    const suggestedProductInstances = useSelector(
        (state: RootState) =>
            state?.productOption?.productData?.suggestedProductInstances
    )
    const productData = useSelector(
        (state: RootState) => state?.productOption?.productData
    )
    const suggestedProductInstances = useSelector(
        (state: RootState) =>
            state?.productOption?.productData?.suggestedProductInstances
    )
    const productData = useSelector(
        (state: RootState) => state?.productOption?.productData
    )

    const { data, isLoading, isError } = useQuery({
        queryKey: ['', slug],
        refetchOnMount: false,
        queryFn: async () => await getProductBySlugClient(slug as string),
    })

    const clearSelectedOptions = () => {
        dispatch(clearOptions())
    }

    const selectedInstances = useMemo(() => {
        if (!suggestedProductInstances) return []

        let result = suggestedProductInstances

        for (let i = 0; i < optionField?.length; i++) {
            if (optionField?.[i] && optionValue?.[i]) {
                result = result?.filter((instance) =>
                    instance?.fieldsValue?.some(
                        (fv) =>
                            fv?.fieldId === optionField?.[i] &&
                            fv?.options?.[0]?.value === optionValue?.[i]
                    )
                )
            }
        }

        return result
    }, [
        slug,
        suggestedProductInstances,
        optionField.join(),
        optionValue.join(),
        slug,
    ])

    const availableAttributes = useMemo(() => {
        if (!productData) return {}

        return getAvailableAttributeValuesByLevel(
            suggestedProductInstances || [],
            optionField,
            optionValue
        )
    }, [productData, optionField, optionValue])

    const instancesWithAmounts = selectedInstances.filter(
        (instance) => instance.amount > 0
    )
    const selectedInstance = productData?.product.isSimpleProduct
        ? suggestedProductInstances?.[0]
        : instancesWithAmounts.length > 0
          ? instancesWithAmounts[0]
          : selectedInstances[0]

    let sellers = instancesWithAmounts.slice(1)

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
            productData?.product?.isSimpleProduct ||
            productData?.attributes.length ===
                optionValue.filter((item) => !!item).length
        )
            return true
        else {
            ;[1, 2, 3, 4, 5, 6].map((_, index) => {
                if (!optionValue?.[index])
                    dispatch(
                        setError({ index, message: 'Must Select Option!!!' })
                    )
            })
            return false
        }
    }

    useEffect(() => {
        if (productData?.product.isSimpleProduct) clearSelectedOptions()
    }, [slug])

    const productSuggestedPrice =
        data?.result?.suggestedProductInstances?.filter(
            (item) => item.id === selectedInstance?.id
        )?.[0]?.formattedPrice

    const productSuggestedQuantity = (id?: string) => {
        if (!id) return 0
        return (
            data?.result?.suggestedProductInstances?.filter(
                (item) => item.id === id
            )?.[0]?.amount ?? 0
        )
    }

    return {
        productSuggestedQuantity,
        productSuggestedPrice,
        defaultInstance: suggestedProductInstances?.[0],
        product: productData?.product,
        attributes: productData?.attributes,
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

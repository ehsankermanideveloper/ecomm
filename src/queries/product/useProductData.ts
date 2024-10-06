import { productCtx } from '@/components/product/context'
import {
    AttributesProps,
    InstancesProps,
    ProductProps,
    SuggestedInstanceProps,
} from '@/components/product/type'
import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { useParams, useSearchParams } from 'next/navigation'
import { useContext, useEffect, useState, useMemo } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type ReturnProps = {
    product: ProductProps | null
    instances: InstancesProps[]
    seller: SuggestedInstanceProps | null
    attributes: AttributesProps[]
    suggestedInstance: SuggestedInstanceProps | null
}

type Props = {
    value?: string
    field?: string
}

export default function useProductData({
    field,
    value,
}: Props = {}): ReturnProps {
    const { slug } = useParams()
    const { featureID } = useContext(productCtx)

    const productInstanceSlug = slug[1]
    const productInstanceId = slug[0]
    const searchParams = useSearchParams()
    const optionField = searchParams.get('attributes[0][f]')
    const optionValue = searchParams.get('attributes[0][v]')

    const url =
        optionField && optionValue
            ? `/market/product/${productInstanceId}/${productInstanceSlug}?attributes[0][f]=${optionField}&attributes[0][v]=${optionField == 'color-options' ? '%23' : ''}${optionValue}`
            : `/market/product/${productInstanceId}/${productInstanceSlug}`

    const { data } = useQuery({
        queryKey: [
            'product',
            productInstanceId,
            productInstanceSlug,
            optionField ?? '',
            optionValue ?? '',
        ],
        queryFn: async () => await fetchWithAuth(url).then((r) => r.json()),
    })

    const [seller, setSeller] = useState<SuggestedInstanceProps | null>(null)
    const [product, setProduct] = useState<ProductProps | null>(null)
    const [attributes, setAttributes] = useState<AttributesProps[]>([])
    const [instances, setInstances] = useState<InstancesProps[]>([])
    const [suggestedInstance, setSuggestedInstance] =
        useState<SuggestedInstanceProps | null>(null)

    useEffect(() => {
        if (data?.success) {
            setProduct(data.result.product)
            setInstances(data.result.instances)
            setSuggestedInstance(data.result.suggestedInstance)
            setAttributes(data.result.attributes)

            const foundSeller = data.result.instances.find((instance) =>
                instance.fieldsValue.some(
                    (field) => field.fieldId === featureID
                )
            )

            // @ts-ignore
            setSeller(foundSeller || null)
        }
    }, [data, featureID])

    return { seller, product, instances, attributes, suggestedInstance }
}

import { productCtx } from '@/components/product/context'
import {
    AttributesProps,
    InstancesProps,
    ProductProps,
    SuggestedInstanceProps,
} from '@/components/product/type'
import productSlugId from '@/queries/product/productSlugId'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useContext, useEffect, useState, useMemo } from 'react'

type ReturnProps = {
    product: ProductProps | null
    instances: InstancesProps[]
    seller: SuggestedInstanceProps | null
    attributes: AttributesProps[]
    suggestedInstance: SuggestedInstanceProps | null
}

export default function useProductData(): ReturnProps {
    const { slug } = useParams()
    const { featureID } = useContext(productCtx)

    const productInstanceSlug = slug[1]
    const productInstanceId = slug[0]

    const { data } = useQuery({
        queryKey: ['/market/product/', productInstanceId, productInstanceSlug],
        queryFn: () => productSlugId(productInstanceId, productInstanceSlug),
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

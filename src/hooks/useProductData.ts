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
import { useEffect, useState } from 'react'

type ReturnProps = {
    product: ProductProps
    instances: InstancesProps[]
    seller: SuggestedInstanceProps
    attributes: AttributesProps[]
    suggestedInstance: SuggestedInstanceProps
}

export default function useProductData(): ReturnProps {
    const { slug } = useParams()

    const { featureID } = productCtx()

    const productInstanceSlug = slug[1]
    const productInstanceId = slug[0]

    const [seller, setSeller] = useState<any>()
    const [product, setProduct] = useState<any>()
    const [attributes, setAttributes] = useState<any>()
    const [instances, setInstances] = useState<any>()
    const [suggestedInstance, setSuggestedInstance] = useState<any>()

    const { data } = useQuery({
        queryKey: ['product-id-slug', productInstanceId, productInstanceSlug],
        queryFn: async () =>
            await productSlugId(productInstanceId, productInstanceSlug),
    })

    useEffect(() => {
        if (data?.success) {
            setProduct(data?.result?.product)
            setInstances(data?.result?.instances)
            setSuggestedInstance(data?.result?.suggestedInstance)
            setAttributes(data?.result?.attributes)

            setSeller(
                instances?.filter((v) =>
                    v.fieldsValue.find((v) => v.fieldId === featureID)
                )[0]
            )
        }
    }, [data])

    return { seller, product, instances, attributes, suggestedInstance }
}

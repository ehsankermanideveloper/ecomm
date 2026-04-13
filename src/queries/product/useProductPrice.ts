import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { getProductBySlugClient } from './useProductData'

const useProductPrice = (slug?: string) => {
    const { slug: slugParams } = useParams()

    const productSlug = slug ?? slugParams

    const { data, isLoading, isError } = useQuery({
        queryKey: ['', productSlug],
        refetchOnMount: false,
        enabled: !!productSlug,
        queryFn: async () =>
            await getProductBySlugClient(productSlug as string),
    })

    const productSuggestedPrice = (id?: string) =>
        data?.result?.suggestedProductInstances?.filter(
            (item) => item.id === id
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
        isLoading,
        isError,
        productSuggestedQuantity,
        productSuggestedPrice,
    }
}
export default useProductPrice

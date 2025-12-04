import { useQuery } from '@tanstack/react-query'

import { Response } from '../types'
import getCustomersImages from './getCustomersImages'
import { Galleries } from '@/components/product/type'

export type TCustomersImagesResult = {
    reviewId: string
    files: Galleries['file'][]
}

export default function useCustomersImages(slug?: string) {
    return useQuery({
        enabled: !!slug,
        queryKey: ['customers-images'],
        queryFn: async (): Promise<Response<TCustomersImagesResult[]>> =>
            await getCustomersImages({ productInstanceSlug: slug }),
    })
}

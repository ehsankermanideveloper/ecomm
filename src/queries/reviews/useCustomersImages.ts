import { useQuery } from '@tanstack/react-query'

import { Response } from '../types'
import getCustomersImages from './getCustomersImages'

export type TCustomersImagesResult = {
    reviewId: string
    files: {
        id: string
        type: string
        link: string
        mimeType: string
    }[]
}

export default function useCustomersImages(slug?: string) {
    return useQuery({
        enabled: !!slug,
        queryKey: ['customers-images'],
        queryFn: async (): Promise<Response<TCustomersImagesResult[]>> =>
            await getCustomersImages(slug),
    })
}

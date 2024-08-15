export type SliderProduct = {
    galleries: {
        id: string
        priority: number
        file: {
            mimeType: 'image/jpeg'
            link: string
            type: 'IMAGE' | 'VIDEO'
        }
    }[]
}

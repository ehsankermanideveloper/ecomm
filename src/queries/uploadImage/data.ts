import { UploadImage } from './type'

export default {
    label: 'Upload image',
    filesID: () => [
        {
            link: '/storybook/image-1.jpg',
            id: 'image-1',
        },
        {
            link: '/storybook/image-2.jpg',
            id: 'image-2',
        },
    ],
} satisfies UploadImage

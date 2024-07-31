import { Galleries } from './types'

export const galleries = [
    {
        id: '1',
        priority: 0,
        file: {
            mimeType: 'image/jpeg',
            link: '/storybook/image-1.jpg',
            type: 'IMAGE',
        },
    },
    {
        id: '2',
        priority: 1,
        file: {
            mimeType: 'image/jpeg',
            link: '/storybook/image-2.jpg',
            type: 'IMAGE',
        },
    },
] satisfies Galleries

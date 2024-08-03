import { CardProductCompare } from './type'

export default {
    id: 'b10f9fe0-989b-4c3e-aef9-3314ec3e84b2',
    title: 'iPhone 13 CH',
    image: '/storybook/image-1.jpg',
    rates: 4.9,
    reviews: 107,
    shipping: 'Free Shipping',
    discount: 35,
    price: 1299,
    currency: '$',
    favorite: true,
    colors: ['#FFD78A', '#292D32', '#D9D9D9'],
    compare: [
        '6.1 in',
        ['12 / 48 MP', 'f.1.9 / f.2.2'],
        '12 MP / f2.2',
        '64 GB',
    ],
} satisfies CardProductCompare

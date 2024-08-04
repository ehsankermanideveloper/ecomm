import { WishlistHeaderProps } from './type'

export default {
    success: true,
    result: [
        {
            id: 'MacBook-pro-2222',
            name: 'MacBook Pro',
            subName: '16-inch (M2)',
            seller: { name: 'Mosiso', id: 'Mosiso' },
            pic: '/images/landing/saving-2.png',
            properties: [
                {
                    id: 'Color',
                    key: 'Color',
                    value: 'Space Gray',
                },
                {
                    id: 'CPU',
                    key: 'CPU',
                    value: '8-Core',
                },
                {
                    id: 'Storage',
                    key: 'Storage',
                    value: '512GB SSD',
                },
                {
                    id: 'Memory',
                    key: 'Memory',
                    value: '8GB unified memory',
                },
            ],
            price: {
                final_price: {
                    __typename: 'Money',
                    currency: '$',
                    value: '1,199.00',
                },
                regular_price: {
                    __typename: 'Money',
                    currency: '$',
                    value: '1,399',
                },
                discount: {
                    __typename: 'ProductDiscount',
                    amount_off: 100000,
                    percent_off: 66.67,
                },
                fixed_product_taxes: [],
            },
            count: 1,
        },
        {
            id: 'MacBook-pro-2223',
            name: 'MacBook Pro',
            subName: '16-inch (M2)',
            seller: { name: 'Mosiso', id: 'Mosiso' },
            pic: '/images/landing/saving-3.png',
            properties: [
                {
                    id: 'Color',
                    key: 'Color',
                    value: 'Space Gray',
                },
                {
                    id: 'CPU',
                    key: 'CPU',
                    value: '8-Core',
                },
                {
                    id: 'Storage',
                    key: 'Storage',
                    value: '512GB SSD',
                },
                {
                    id: 'Memory',
                    key: 'Memory',
                    value: '8GB unified memory',
                },
            ],
            price: {
                final_price: {
                    __typename: 'Money',
                    currency: '$',
                    value: '1,199.00',
                },
                regular_price: {
                    __typename: 'Money',
                    currency: '$',
                    value: '1,399',
                },
                discount: {
                    __typename: 'ProductDiscount',
                    amount_off: 100000,
                    percent_off: 66.67,
                },
                fixed_product_taxes: [],
            },
            count: 1,
        },
    ],
    pagination: { total: 0 },
} satisfies WishlistHeaderProps

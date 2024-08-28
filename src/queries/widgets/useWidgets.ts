import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

const dataFake = {
    success: true,
    result: [
        {
            data: [],
            typeName: 'first_full_banners',
            title: 'Slider Banners',
        },
        {
            data: [
                {
                    id: 'abd6e5b0-87d1-46f8-ba1e-cb07de7df723',
                    name: 'Electronics',
                    slug: 'ec-1721721918891-Electronics',
                    description:
                        'Devices and gadgets including phones, laptops, and accessories.',
                    priority: 0,
                    parentId: null,
                    galleries: [
                        {
                            id: '5d351443-3952-41e4-bca4-97c4985c8cc4',
                            file: {
                                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/23/d0e26dd6-2bb0-484e-ac2a-e946c81dfdc7.png',
                            },
                        },
                    ],
                },
                {
                    id: 'ecf27a2f-f1a3-49cc-8ed5-82fca5e7f046',
                    name: 'Clothing',
                    slug: 'ec-1721721936770-Clothing',
                    description:
                        'Apparel and accessories for men, women, and children.',
                    priority: 1,
                    parentId: null,
                    galleries: [
                        {
                            id: '5d351443-3952-41e4-bca4-97c4985c8cc4',
                            file: {
                                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/23/d0e26dd6-2bb0-484e-ac2a-e946c81dfdc7.png',
                            },
                        },
                    ],
                },
                {
                    id: 'f186dd68-f2fa-4696-b7f6-c077bba26388',
                    name: 'Home Appliances',
                    slug: 'ec-1721721952433-Home-Appliances',
                    description:
                        'Household appliances including refrigerators, washing machines, and kitchen gadgets.',
                    priority: 2,
                    parentId: null,
                    galleries: [
                        {
                            id: '5d351443-3952-41e4-bca4-97c4985c8cc4',
                            file: {
                                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/23/d0e26dd6-2bb0-484e-ac2a-e946c81dfdc7.png',
                            },
                        },
                    ],
                },
                {
                    id: '6b980afe-af04-44bc-a1a3-e61a1bb8bf3d',
                    name: 'Sports & Outdoors',
                    slug: 'ec-1721721967782-Sports-&-Outdoors',
                    description:
                        'Gear and equipment for sports, fitness, and outdoor activities.',
                    priority: 3,
                    parentId: null,
                    galleries: [
                        {
                            id: '5d351443-3952-41e4-bca4-97c4985c8cc4',
                            file: {
                                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/23/d0e26dd6-2bb0-484e-ac2a-e946c81dfdc7.png',
                            },
                        },
                    ],
                },
                {
                    id: '0ab7aca3-2588-4137-9ae2-ad1c05d9fcb7',
                    name: 'Toys',
                    slug: 'ec-1721721977799-Toys',
                    description: 'Toys and games for children of all ages.',
                    priority: 4,
                    parentId: null,
                    galleries: [
                        {
                            id: '5d351443-3952-41e4-bca4-97c4985c8cc4',
                            file: {
                                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/23/d0e26dd6-2bb0-484e-ac2a-e946c81dfdc7.png',
                            },
                        },
                    ],
                },
                {
                    id: '1ee2db25-76e8-48a8-a0bb-ac105f5c3af2',
                    name: 'Books',
                    slug: 'ec-1721721991791-Books',
                    description:
                        'Books across various genres including fiction, non-fiction, and educational.',
                    priority: 5,
                    parentId: null,
                    galleries: [
                        {
                            id: '5d351443-3952-41e4-bca4-97c4985c8cc4',
                            file: {
                                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/23/d0e26dd6-2bb0-484e-ac2a-e946c81dfdc7.png',
                            },
                        },
                    ],
                },
            ],
            typeName: 'main_categories',
            title: 'Main Categories',
        },
        {
            data: [
                {
                    id: 'c6f5701d-ef76-4387-88ef-2d80f0b52abb',
                    name: 'Mobile Phone',
                    slug: 'ec-1721884038924-Mobile-Phone',
                    description:
                        'Various types of mobile phones, including feature phones, smartphones, and accessories.',
                    priority: 0,
                    parentId: 'b4e66acd-979d-424d-995f-e1e747172466',
                    galleries: [
                        {
                            id: '75613c1b-05c3-4986-919f-f9c016a4cbbd',
                            file: {
                                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/23/1d5d7955-a97f-4bdd-bccb-52f319d02f35.png',
                            },
                        },
                    ],
                },
            ],
            typeName: 'product_categories',
            title: 'Product Categories',
        },
        {
            data: [
                {
                    title: 'Apple iPhone 13 CH dual-sim 512GB And 4GB Mobile Phone',
                    productId: 'b10f9fe0-989b-4c3e-aef9-3314ec3e84b2',
                    slug: 'Apple-iPhone-13-CH-dual-sim-512GB-And-4GB-Mobile-Phone',
                    instanceCount: '1',
                    salesCount: '2',
                    colorOptions: ['#000000'],
                    gallery: [
                        {
                            url: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/25/23fb6554-612b-4d12-8f5a-11c37f7feb14.jpeg',
                            fileId: '0e31a09c-956d-4a3e-9841-44d52ce58a20',
                        },
                    ],
                    review: {
                        avg: 3.42,
                        count: 19,
                    },
                    price: {
                        min: 1500,
                        max: 1500,
                    },
                },
                {
                    title: 'Apple iPhone 13 CH single-sim 128GB And 16GB Mobile Phone',
                    productId: 'b10f9fe0-989b-4c3e-aef9-3314ec3e84b2',
                    slug: 'Apple-iPhone-13-CH-single-sim-128GB-And-16GB-Mobile-Phone',
                    instanceCount: '1',
                    salesCount: '0',
                    colorOptions: ['#000000'],
                    gallery: [
                        {
                            url: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/25/23fb6554-612b-4d12-8f5a-11c37f7feb14.jpeg',
                            fileId: '0e31a09c-956d-4a3e-9841-44d52ce58a20',
                        },
                    ],
                    review: {
                        avg: 4,
                        count: 1,
                    },
                    price: {
                        min: 1100,
                        max: 1100,
                    },
                },
                {
                    title: 'Apple Iphone 13 pro single-sim 128GB And 16GB Mobile Phone',
                    productId: 'bcb4d31e-e4e5-47d3-861e-4cd1440ddcd4',
                    slug: 'Apple-Iphone-13-pro-single-sim-128GB-And-16GB-Mobile-Phone',
                    instanceCount: '1',
                    salesCount: '0',
                    colorOptions: ['#FF0000'],
                    gallery: [
                        {
                            url: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/8/5/b4a3b674-2e33-4a49-8559-15e23ef66755.jpeg',
                            fileId: '6b6ccd45-36c1-458c-a5d0-a364d5d8124a',
                        },
                    ],
                    review: {
                        avg: 4,
                        count: 2,
                    },
                    price: {
                        min: 1250,
                        max: 1250,
                    },
                },
            ],
            typeName: 'most_popular_products',
            title: 'Most popular products',
        },
        {
            data: [
                {
                    title: 'Apple iPhone 13 CH dual-sim 512GB And 4GB Mobile Phone',
                    productId: 'b10f9fe0-989b-4c3e-aef9-3314ec3e84b2',
                    slug: 'Apple-iPhone-13-CH-dual-sim-512GB-And-4GB-Mobile-Phone',
                    instanceCount: '1',
                    salesCount: '2',
                    colorOptions: ['#000000'],
                    gallery: [
                        {
                            url: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/25/23fb6554-612b-4d12-8f5a-11c37f7feb14.jpeg',
                            fileId: '0e31a09c-956d-4a3e-9841-44d52ce58a20',
                        },
                    ],
                    review: {
                        avg: 3.42,
                        count: 19,
                    },
                    price: {
                        min: 1500,
                        max: 1500,
                    },
                },
                {
                    title: 'Apple iPhone 13 CH single-sim 128GB And 16GB Mobile Phone',
                    productId: 'b10f9fe0-989b-4c3e-aef9-3314ec3e84b2',
                    slug: 'Apple-iPhone-13-CH-single-sim-128GB-And-16GB-Mobile-Phone',
                    instanceCount: '2',
                    salesCount: '0',
                    colorOptions: ['#FF0000', '#000000'],
                    gallery: [
                        {
                            url: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/7/25/23fb6554-612b-4d12-8f5a-11c37f7feb14.jpeg',
                            fileId: '0e31a09c-956d-4a3e-9841-44d52ce58a20',
                        },
                    ],
                    review: {
                        avg: 4,
                        count: 1,
                    },
                    price: {
                        min: 1100,
                        max: 1300,
                    },
                },
                {
                    title: 'Apple Iphone 13 pro single-sim 128GB And 16GB Mobile Phone',
                    productId: 'bcb4d31e-e4e5-47d3-861e-4cd1440ddcd4',
                    slug: 'Apple-Iphone-13-pro-single-sim-128GB-And-16GB-Mobile-Phone',
                    instanceCount: '1',
                    salesCount: '0',
                    colorOptions: ['#FF0000'],
                    gallery: [
                        {
                            url: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/8/5/b4a3b674-2e33-4a49-8559-15e23ef66755.jpeg',
                            fileId: '6b6ccd45-36c1-458c-a5d0-a364d5d8124a',
                        },
                    ],
                    review: {
                        avg: 4,
                        count: 2,
                    },
                    price: {
                        min: 1250,
                        max: 1250,
                    },
                },
            ],
            typeName: 'most_sold_products',
            title: 'Most sold products',
        },
    ],
}

export default function useWidgets() {
    const [result, setResult] = useState<any[]>()
    const [status, setStatus] = useState<boolean>()

    const { data, error } = useQuery({
        queryKey: ['widgets'],
        queryFn: async () => await api('/market/widgets'),
        initialData: dataFake,
    })

    useEffect(() => {
        if (data) {
            setResult(data.result)
            setStatus(data.status)
        }
    }, [data])

    return { result, status, error }
}

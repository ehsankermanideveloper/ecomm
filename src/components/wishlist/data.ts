import { WishlistHeaderProps } from './type'

export default {
    success: true,
    result: [
        {
            id: '1b9dea6d-3ca9-4029-b4d4-3afad83bfa62',
            productInstance: {
                id: '82fbaa2c-b1f0-4526-b2b8-3fd739b3708a',
                title: 'Apple Iphone 13 pro single-sim 128GB And 16GB Mobile Phone',
                slug: 'Apple-Iphone-13-pro-single-sim-128GB-And-16GB-Mobile-Phone',
                uniqueSlug: 'ep-1722863637693-iPhone-13-CH',
                amount: 15,
                price: 1250,
                store: {
                    id: '08ab647a-b026-4595-8126-c73f261d9d53',
                    name: 'Amazing phone',
                    code: '1RDnHE',
                },
                fieldsValue: [
                    {
                        id: '01fa8fac-d07d-4868-a13e-aa4fada6b52d',
                        fieldId: 'd7bcf74d-7163-4bbe-bb33-8ed27e0f5f63',
                        optionId: '3584bbab-2223-49a0-be42-bc105d04422f',
                        value: '128GB',
                        type: 'select',
                        field: {
                            name: 'Memory Storage',
                            fieldName: 'memory-storage',
                            affectPrice: true,
                        },
                    },
                    {
                        id: '70cb9615-bbac-4aa9-8655-6eb0ba340176',
                        fieldId: '25b88a57-be0e-47e0-b248-b0a4fd2d122b',
                        optionId: '7a7ddf64-ac88-43c3-81fe-1860cc7cbe30',
                        value: '16GB',
                        type: 'select',
                        field: {
                            name: 'RAM',
                            fieldName: 'ram-storage',
                            affectPrice: true,
                        },
                    },
                    {
                        id: '2a6c019f-d9d2-4f77-a51a-bd959c3f8e08',
                        fieldId: 'ae9ff153-6812-49e2-9913-3b1926389b5a',
                        optionId: 'a10f4ec4-3cd8-4614-bb15-1fcb8aaf2279',
                        value: '#FF0000',
                        type: 'color',
                        field: {
                            name: 'Color',
                            fieldName: 'color-options',
                            affectPrice: true,
                        },
                    },
                    {
                        id: '02b4d13a-0ba0-468d-ad51-5792a759d3e7',
                        fieldId: 'dcd04f93-5afe-4554-8859-f4c595efe7c8',
                        optionId: '98201786-c9d9-415d-b47f-08701da0e8af',
                        value: '6.7',
                        type: 'select',
                        field: {
                            name: 'Size',
                            fieldName: 'size-options',
                            affectPrice: true,
                        },
                    },
                    {
                        id: '21111c56-02fb-4aa6-a303-bc86b1d32654',
                        fieldId: '5d946837-c071-448f-9ecf-5a082f0dddf7',
                        optionId: '82964b4a-d5c7-49f5-b65b-fce8f68c0e84',
                        value: 'ios',
                        type: 'select',
                        field: {
                            name: 'Operating System',
                            fieldName: 'os-options',
                            affectPrice: false,
                        },
                    },
                    {
                        id: '017f07f7-f930-4007-8af4-ffe5ab6f62fe',
                        fieldId: '201e7841-2764-4e10-aaae-8788c7820c47',
                        optionId: '2801ff07-2a9f-47b0-8ba0-4ad84433ba00',
                        value: 'single-sim',
                        type: 'select',
                        field: {
                            name: 'SIM Count',
                            fieldName: 'sim-count-options',
                            affectPrice: false,
                        },
                    },
                    {
                        id: 'd038c6f4-29d9-42f5-8a2f-336a80f87ee0',
                        fieldId: '075108c2-7b33-40c7-9cea-ece547442df9',
                        optionId: 'a5b955f2-00a7-4706-b783-6d1f751a4f86',
                        value: 'Active',
                        type: 'select',
                        field: {
                            name: 'Status',
                            fieldName: 'status-options',
                            affectPrice: false,
                        },
                    },
                ],
            },
            product: {
                id: 'bcb4d31e-e4e5-47d3-861e-4cd1440ddcd4',
                name: 'Iphone 13 pro',
                modelName: 'Iphone 13 pro',
                galleries: [
                    {
                        id: 'abfccd76-0952-4f2c-952e-46f953dfb6a0',
                        file: {
                            mimeType: 'image/jpeg',
                            link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2024/8/5/b4a3b674-2e33-4a49-8559-15e23ef66755.jpeg',
                        },
                    },
                ],
            },
        },
    ],
    pagination: {
        total: 1,
        currentPage: 0,
    },
} satisfies WishlistHeaderProps

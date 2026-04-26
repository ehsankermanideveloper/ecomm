import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { ResultPLP } from '@/queries/productList/getProductList'

export const fakeResultPLP: any = {
    category: {
        name: 'برنج',
        priority: 43,
        description: '<p>برنج</p>',
        slug: 'ce-برنج',
        hierarchyCategories: [
            {
                id: '9747cc49-f36d-47c6-b53a-12d643a3f520',
                name: 'سوپرمارکت',
                slug: 'ce-سوپرمارکت',
                description: '<p>سوپرمارکت</p>',
                type: 'GROUP',
                priority: 3,
                parentId: null,
                image: {
                    id: '110f8941-58f7-429b-89ec-11a8c6553552',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/4/10/563eb35e-1fb8-4c07-b10e-5476a89b588f.png',
                    altText: null,
                },
                icon: {
                    id: '13162a14-8a79-4a85-9c8f-0db5d428e872',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/4/10/10393160-a65f-4dcd-b53a-633ff6e7b8cb.svg+xml',
                    altText: null,
                },
            },
            {
                id: '55b51a8a-06d7-48c6-bc7b-3bc51a25756c',
                name: 'کالاهای اساسی و خواربار',
                slug: 'ce-کالاهای-اساسی-و-خواربار',
                description: '<p>کالاهای اساسی و خواربار</p>',
                type: 'GROUP',
                priority: 42,
                parentId: '9747cc49-f36d-47c6-b53a-12d643a3f520',
                image: {
                    id: '78e5e70c-428f-4d43-a8fe-f485723ad16a',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/4/10/0e1c73ae-f552-4a93-94ee-8bd3176b6ca6.png',
                    altText: null,
                },
                icon: {
                    id: '5f672d03-1452-41f9-9b0b-070026a0fbf7',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/3/24/0941eb77-9bdc-4dc6-ae0f-7c7c0c8294e0.png',
                    altText: null,
                },
            },
            {
                id: '17499684-e2a0-4f6d-bae4-cc908448a966',
                name: 'برنج',
                slug: 'ce-برنج',
                description: '<p>برنج</p>',
                type: 'PRODUCT',
                priority: 43,
                parentId: '55b51a8a-06d7-48c6-bc7b-3bc51a25756c',
                image: {
                    id: '0054d332-9955-4477-8c2c-37a383bfaab0',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/4/9/09e72fb5-97ce-4909-a4e4-0e1b24de5a94.png',
                    altText: null,
                },
                icon: {
                    id: '0db5a34f-94d3-450c-ae6b-2f8d7c87bc38',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/3/24/785638f6-f75d-40fa-884f-0c46ed8de447.png',
                    altText: null,
                },
            },
        ],
    },
    filters: {
        attributes: [
            {
                id: '0c28e53b-c156-4abd-8c56-3afa34c3d7bd',
                name: 'نوع',
                helpText: 'نوع برنج',
                fieldName: '64',
                type: 'select',
                affectPrice: false,
                options: [
                    {
                        id: '77b3d1ad-d44b-4d6c-b989-e561a11655cc',
                        name: 'دانه بلند',
                        value: 'دانه بلند',
                        priority: 0,
                    },
                    {
                        id: '4628c39a-28ff-40e9-8110-931e4b1e30c8',
                        name: 'دانه کوتاه',
                        value: 'دانه کوتاه',
                        priority: 1,
                    },
                ],
            },
            {
                id: '7e7837b1-ea02-446d-97de-f38084dc65d6',
                name: 'کیفیت',
                helpText: 'درجه کیفی برنج را مشخص کنید. ',
                fieldName: '65',
                type: 'select',
                affectPrice: false,
                options: [
                    {
                        id: '9b0f9db2-d9ae-4b80-914a-215ad3526ebd',
                        name: 'درجه ۱',
                        value: 'درجه ۱',
                        priority: 0,
                    },
                    {
                        id: '7640b098-f602-48f2-9871-1edc3342432c',
                        name: 'درجه ۲',
                        value: 'درجه ۲',
                        priority: 1,
                    },
                    {
                        id: '776b40d5-9bac-4a35-a3ed-8b79639eae76',
                        name: 'درجه ۳',
                        value: 'درجه ۳',
                        priority: 2,
                    },
                ],
            },
            {
                id: 'c38996d1-cc8f-4ab8-b3e0-981b73d8e157',
                name: 'میزان شکستگی دانه‌ها',
                helpText: 'میزان شکستگی دانه‌های برنج را مشخص کنید.',
                fieldName: '66',
                type: 'select',
                affectPrice: false,
                options: [
                    {
                        id: 'a5ca56f6-d1e9-41c6-8af6-245fc59bf9e2',
                        name: 'سالم',
                        value: 'سالم',
                        priority: 0,
                    },
                    {
                        id: 'b2a23b84-fb9f-4506-b8c5-cbb9c9dbbcf5',
                        name: 'نیم‌شکسته',
                        value: 'نیم‌شکسته',
                        priority: 5,
                    },
                    {
                        id: '8ab3f696-6a0f-45cd-b054-2357a99f8d1f',
                        name: 'لاشه',
                        value: 'لاشه',
                        priority: 1,
                    },
                ],
            },
            {
                id: '9542e383-815a-4c86-ac00-e0d50ed30c90',
                name: 'عطر و طعم',
                helpText: 'لطفاً مشخص کنید که برنج دارای عطر خاصی است یا نه.',
                fieldName: '67',
                type: 'select',
                affectPrice: false,
                options: [
                    {
                        id: '7ebc4d31-5e0c-4325-9458-1a51a2678ee8',
                        name: 'معطر',
                        value: 'معطر',
                        priority: 0,
                    },
                    {
                        id: '319e10d9-efd6-4613-a244-f03ac08e1386',
                        name: 'بی‌عطر',
                        value: 'بی‌عطر',
                        priority: 2,
                    },
                    {
                        id: 'b35d6c51-4c46-45fc-a732-dad8f5119a24',
                        name: 'نیمه‌معطر',
                        value: 'نیمه‌معطر',
                        priority: 1,
                    },
                ],
            },
            {
                id: '3a9ec2a6-6d95-4b89-a0be-90bb3eecd31b',
                name: 'سطح پاکیزگی',
                helpText: 'آیا برنج قبل از بسته‌بندی پاک‌سازی شده است یا خیر؟',
                fieldName: '68',
                type: 'select',
                affectPrice: false,
                options: [
                    {
                        id: '98b77355-a5f5-457b-ad32-bc7f86332b9c',
                        name: 'پاک‌شده',
                        value: 'پاک‌شده',
                        priority: 0,
                    },
                    {
                        id: '9c60f8fb-1c7f-4d61-825d-aa147c8f80c5',
                        name: 'نیمه‌پاک‌شده',
                        value: 'نیمه‌پاک‌شده',
                        priority: 1,
                    },
                ],
            },
            {
                id: '41b4d260-fb77-4abe-b947-91c859d5b426',
                name: 'نحوه بسته‌بندی',
                helpText: 'نوع بسته‌بندی نقش مهمی در نگهداری و فروش برنج دارد',
                fieldName: '69',
                type: 'select',
                affectPrice: false,
                options: [
                    {
                        id: '30468c6c-af1f-4bf2-a7a2-77eda4e300a2',
                        name: 'کیسه‌ای',
                        value: 'کیسه‌ای',
                        priority: 1,
                    },
                    {
                        id: '45befc28-0d61-491d-896b-6f4354977806',
                        name: 'وکیوم',
                        value: 'وکیوم',
                        priority: 2,
                    },
                    {
                        id: 'f99503b0-f8d3-4cc7-8a6e-9639486d4c9b',
                        name: 'فله‌ای',
                        value: 'فله‌ای',
                        priority: 0,
                    },
                ],
            },
            {
                id: '7ad30f75-9b3a-4d5d-8fc0-edd77bfb65f4',
                name: 'درجه سبوس‌گیری',
                helpText: 'سبوس‌گیری روی ارزش غذایی و رنگ برنج تأثیر دارد',
                fieldName: '72',
                type: 'select',
                affectPrice: false,
                options: [
                    {
                        id: '7a5e53ec-7625-46ef-bf93-c360d2735068',
                        name: 'نیمه‌سبوس‌دار',
                        value: 'نیمه‌سبوس‌دار',
                        priority: 1,
                    },
                    {
                        id: 'f5caec00-c81d-4222-83eb-713c69ec7194',
                        name: 'سبوس‌دار',
                        value: 'سبوس‌دار',
                        priority: 0,
                    },
                    {
                        id: '3cd514d4-9975-4a9c-af76-96d1349c4f66',
                        name: 'بدون سبوس',
                        value: 'بدون سبوس',
                        priority: 2,
                    },
                ],
            },
            {
                id: '620031bf-9035-4b3f-92b0-39dce8e399db',
                name: 'رنگ دانه‌ها',
                helpText: 'رنگ برنج را مشخص کنید.',
                fieldName: '73',
                type: 'select',
                affectPrice: false,
                options: [
                    {
                        id: '27c5a4c3-b581-45e4-af37-2d861129385f',
                        name: 'سفید',
                        value: 'سفید',
                        priority: 0,
                    },
                    {
                        id: 'e7c55837-6d13-4679-a82e-d30fcf811272',
                        name: 'قهوه‌ای',
                        value: 'قهوه‌ای',
                        priority: 1,
                    },
                ],
            },
        ],
        cities: [
            {
                id: '91a16b1b-2a68-4f7f-b67d-bc67de2ffec3',
                name: 'مشهد',
            },
            {
                id: '3abfc46b-b4ec-4ca8-b7c9-33ec1f1da472',
                name: 'هرات',
            },
        ],
        brands: [
            {
                id: '92034313-614e-4232-95e2-58bd20264afe',
                name: 'Selab Marka',
                title: 'Selab Marka',
                description: 'Selab Marka rice',
                code: '1069',
                showBrandInTitle: true,
                value: '1069',
            },
            {
                id: 'cf546431-c937-4a31-8edb-36b70156cc4a',
                name: 'انبیاء خان مارکه',
                title: 'انبیاء خان مارکه',
                description: 'انبیاء خان مارکه برنج',
                code: '1071',
                showBrandInTitle: true,
                value: '1071',
            },
            {
                id: '10ff2197-fdcd-4a8c-882d-183c5c4331a7',
                name: 'NAZ Rice Mills',
                title: 'NAZ Rice Mills',
                description: 'NAZ Rice Mills',
                code: '1070',
                showBrandInTitle: true,
                value: '1070',
            },
            {
                id: '84943b5e-3422-4872-beae-f01f5a65eb56',
                name: 'رستم',
                title: 'رستم',
                description: 'رستم',
                code: '1072',
                showBrandInTitle: true,
                value: '1072',
            },
            {
                id: '12065d8f-a525-42fa-966c-b8491442f2ce',
                name: 'test222',
                title: 'test222',
                description: 'sdfgsdfgsdfg',
                code: '1129',
                showBrandInTitle: true,
                value: '1129',
            },
            {
                id: '71c34067-0d25-4455-a59c-b52cd52ce055',
                name: 'تست برند2',
                title: 'تست برند2',
                description: 'تست برند2',
                code: '1140',
                showBrandInTitle: true,
                value: '1140',
            },
        ],
        priceRange: {
            max: {
                value: 2300,
                currency: {
                    name: 'Afghanistan fiat currency',
                    symbol: '؋',
                },
            },
            min: {
                value: 100,
                currency: {
                    name: 'Afghanistan fiat currency',
                    symbol: '؋',
                },
            },
        },
    },
    products: [
        {
            title: 'برنج دانه کوتاه sddfdfdf df df  NAZ Rice Mills (20 grکیلوگرم)',
            productId: 'dddbcc78-6556-46d3-b700-56e93c2a735f',
            slug: 'برنج-دانه-کوتاه-sddfdfdf-df-df--برند-NAZ-Rice-Mills-(20-grکیلوگرم)-40643',
            instanceCount: '1',
            totalPrice: '100',
            salesCount: '0',
            colorOptions: [],
            gallery: [
                {
                    url: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/10/9/f583e455-9395-4475-81fe-cf57b3f39030.png',
                    fileId: 'f31e3e08-17ad-4c21-a80d-fa9d41b5f7b4',
                    altText: null,
                    priority: 0,
                },
            ],
            viewsCount: '0',
            createdAt: '2025-10-09T16:13:26.523+03:30',
            productName: 'sddfdfdf df df ',
            productModel: 'sddfdfdf df df ',
            categoryId: '17499684-e2a0-4f6d-bae4-cc908448a966',
            productInstanceIds: ['e10cc9f3-e858-4265-9d40-504677789491'],
            rn: '1',
            cities: [
                {
                    id: '3abfc46b-b4ec-4ca8-b7c9-33ec1f1da472',
                    name: 'هرات',
                },
            ],
            review: {
                avg: 0,
                count: 0,
            },
            formattedPrice: {
                min: {
                    value: 100,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                max: {
                    value: 100,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                fixed: {
                    value: 100,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                afterDiscount: null,
                discount: null,
            },
            currency: {
                symbol: '؋',
                name: 'Afghanistan fiat currency',
            },
        },
        {
            title: 'برنج دانه بلند سوپر کائنات 1121 رستم (25کیلوگرم)',
            productId: '0264d082-48db-4c7c-83e0-8070d8ebce75',
            slug: 'برنج-دانه-بلند-سوپر-کائنات-1121-برند-رستم-(25کیلوگرم)-40397',
            instanceCount: '1',
            totalPrice: '2150',
            salesCount: '0',
            colorOptions: [],
            gallery: [
                {
                    url: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/3/27/fb22f5b9-fb92-4e8a-8ba4-2335b2cac9b7.png',
                    fileId: '7038ed42-af4a-481e-8b6c-4dec0ad49a9e',
                    altText: null,
                    priority: 0,
                },
                {
                    url: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/3/27/327b9930-d5b8-44da-bbf6-9735486bfa06.png',
                    fileId: 'cde2b9db-43d2-4ada-96ea-eef216b287d2',
                    altText: null,
                    priority: 1,
                },
            ],
            viewsCount: '0',
            createdAt: '2025-03-27T21:07:00.522+03:30',
            productName:
                'برنج هندی رستم (برنج باسمتی سله سوپر کائنات رُستم ۲۵ کیلوگرم | دانه بلند، خوش‌عطر)',
            productModel: 'سوپر کائنات 1121',
            categoryId: '17499684-e2a0-4f6d-bae4-cc908448a966',
            productInstanceIds: ['09e21755-26cf-4f82-94e8-00bbdbfc89e2'],
            rn: '1',
            cities: [
                {
                    id: '3abfc46b-b4ec-4ca8-b7c9-33ec1f1da472',
                    name: 'هرات',
                },
            ],
            review: {
                avg: 0,
                count: 0,
            },
            formattedPrice: {
                min: {
                    value: 2150,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                max: {
                    value: 2150,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                fixed: {
                    value: 2150,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                afterDiscount: null,
                discount: null,
            },
            currency: {
                symbol: '؋',
                name: 'Afghanistan fiat currency',
            },
        },
        {
            title: 'برنج دانه بلند درجه ۱ انبیاء خان مارکه (25کیلوگرم)',
            productId: '30292a5c-9d94-4e8c-9922-0862c4cc8776',
            slug: 'برنج-دانه-بلند-درجه-۱-برند-انبیاء-خان-مارکه-(25کیلوگرم)-40396',
            instanceCount: '1',
            totalPrice: '1850',
            salesCount: '0',
            colorOptions: [],
            gallery: [
                {
                    url: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/3/27/d02c47f3-6a3c-43b9-8356-e6c1b7afc708.png',
                    fileId: '5266db60-0ae3-487c-add8-f872a8a20df0',
                    altText: null,
                    priority: 0,
                },
            ],
            viewsCount: '0',
            createdAt: '2025-03-27T21:04:10.252+03:30',
            productName: 'برنج انبیا خان ',
            productModel: 'درجه ۱',
            categoryId: '17499684-e2a0-4f6d-bae4-cc908448a966',
            productInstanceIds: ['89b8be77-9c04-4312-b257-2013e6ade454'],
            rn: '1',
            cities: [
                {
                    id: '3abfc46b-b4ec-4ca8-b7c9-33ec1f1da472',
                    name: 'هرات',
                },
            ],
            review: {
                avg: 0,
                count: 0,
            },
            formattedPrice: {
                min: {
                    value: 1850,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                max: {
                    value: 1850,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                fixed: {
                    value: 1850,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                afterDiscount: null,
                discount: null,
            },
            currency: {
                symbol: '؋',
                name: 'Afghanistan fiat currency',
            },
        },
        {
            title: 'برنج دانه بلند گل سرخ NAZ Rice Mills (25کیلوگرم)',
            productId: '44225e92-5b67-4dec-b77c-623f0d2827b4',
            slug: 'برنج-دانه-بلند-گل-سرخ-برند-NAZ-Rice-Mills-(25کیلوگرم)-40395',
            instanceCount: '1',
            totalPrice: '2300',
            salesCount: '0',
            colorOptions: [],
            gallery: [
                {
                    url: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/3/27/601f903e-01ed-4c4b-8d79-51e939588ac8.png',
                    fileId: '4ba81f8d-b217-49c2-89f2-2de4859a30a8',
                    altText: null,
                    priority: 0,
                },
                {
                    url: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/3/27/d6096d12-5ab8-4b26-a0f4-1f39908453b2.png',
                    fileId: 'f6357f13-c777-41f2-b66e-ed9a56656c15',
                    altText: null,
                    priority: 1,
                },
            ],
            viewsCount: '0',
            createdAt: '2025-03-27T21:00:25.919+03:30',
            productName:
                'برنج سیله کاینات چاول درجه اول (برنج گل سرخ ناز رایس ملز)',
            productModel: 'گل سرخ',
            categoryId: '17499684-e2a0-4f6d-bae4-cc908448a966',
            productInstanceIds: ['ce6d0225-040e-48ff-a121-831ec45868a2'],
            rn: '1',
            cities: [
                {
                    id: '3abfc46b-b4ec-4ca8-b7c9-33ec1f1da472',
                    name: 'هرات',
                },
            ],
            review: {
                avg: 0,
                count: 0,
            },
            formattedPrice: {
                min: {
                    value: 2300,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                max: {
                    value: 2300,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                fixed: {
                    value: 2300,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                afterDiscount: null,
                discount: null,
            },
            currency: {
                symbol: '؋',
                name: 'Afghanistan fiat currency',
            },
        },
        {
            title: 'برنج دانه بلند  ۱۰۰٪ خالص Selab Marka (25کیلوگرم)',
            productId: 'c320b789-1d96-4169-91a1-13ff6b101923',
            slug: 'برنج-دانه-بلند--۱۰۰٪-خالص-برند-Selab-Marka-(25کیلوگرم)-40394',
            instanceCount: '1',
            totalPrice: '1850',
            salesCount: '0',
            colorOptions: [],
            gallery: [
                {
                    url: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/3/27/68f1b958-ed6c-4e32-a348-e43bd44f43ba.png',
                    fileId: '63d7d1fa-2bdd-434c-a4d1-6c8e1f9d7902',
                    altText: null,
                    priority: 0,
                },
                {
                    url: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/3/27/4e690dec-3c86-4bee-9a84-c66accda48bd.png',
                    fileId: '24bc5933-a812-4e10-98b0-8a5e583144da',
                    altText: null,
                    priority: 1,
                },
            ],
            viewsCount: '0',
            createdAt: '2025-03-27T20:20:25.399+03:30',
            productName:
                'برنج سیلاب (برنج سيلاب ۱۰۰٪ خالص – عطردار، دانه بلند و ممتاز برای پخت روزمره)',
            productModel: ' ۱۰۰٪ خالص',
            categoryId: '17499684-e2a0-4f6d-bae4-cc908448a966',
            productInstanceIds: ['ac04a7e4-4971-4fb8-8652-35193b339074'],
            rn: '1',
            cities: [
                {
                    id: '3abfc46b-b4ec-4ca8-b7c9-33ec1f1da472',
                    name: 'هرات',
                },
            ],
            review: {
                avg: 0,
                count: 0,
            },
            formattedPrice: {
                min: {
                    value: 1850,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                max: {
                    value: 1850,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                fixed: {
                    value: 1850,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                afterDiscount: null,
                discount: null,
            },
            currency: {
                symbol: '؋',
                name: 'Afghanistan fiat currency',
            },
        },
    ],
    sort: {
        current: 10,
    },
    sortOptions: [
        {
            id: 10,
            name: 'مرتبط‌ترین',
        },
        {
            id: 20,
            name: 'گران‌ترین',
        },
        {
            id: 30,
            name: 'ارزان‌ترین',
        },
        {
            id: 40,
            name: 'جدیدترین',
        },
        {
            id: 50,
            name: 'قدیمی‌ترین',
        },
    ],
}

export const fakeReviews: any = {
    instances: [],
    product: {
        id: 'e560c426-e2e5-4afe-b5ed-fe09a0ca7271',
        createdAt: '2025-12-02T13:14:29.101+04:30',
        updatedAt: '2026-04-12T14:06:51.947+04:30',
        deletedAt: null,
        name: 'هایلایتر تست pdp',
        nameSearch: 'هایلایتر تست pdp هایلایتر تست pdp',
        keywords:
            'hot_product_for_today,trending_products,trending_category_products',
        modelName: 'هایلایتر تست pdp',
        description: {
            html: '<p>هایلایتر تست pdp هایلایتر تست pdp هایلایتر تست pdpهایلایتر تست pdpهایلایتر تست pdpهایلایتر تست pdp هایلایتر تست pdpهایلایتر تست pdp هایلایتر تست pdp هایلایتر تست pdpهایلایتر تست pdpv</p><p>هایلایتر تست pdp هایلایتر تست pdp هایلایتر تست pdpهایلایتر تست pdp هایلایتر تست pdpهایلایتر تست pdp هایلایتر تست pdp </p><p>هایلایتر تست pdp هایلایتر تست pdpهایلایتر تست pdp هایلایتر تست pdp </p><p>هایلایتر تست pdp</p><p>هایلایتر تست pdp</p><p>هایلایتر تست pdpهایلایتر تست pdp</p>',
        },
        code: '41926',
        status: 0,
        createdBy: 'SELLER',
        countInstances: 0,
        categoryId: 'c079d7b0-5c39-40ba-abff-b1e386a2c68c',
        typeId: null,
        brandId: '82feb637-438c-44f6-9e35-22c2251bb289',
        storeId: 'c415712d-f988-4864-837a-291df3dbd94b',
        viewsCount: '0',
        highlights: ['هایلایتر تست pdp', ''],
        productOrigin: 'Albania',
        metaTitle: '',
        metaDescription: '',
        seoKeywords: '',
        seoCanonicalTag: null,
        seoIndex: true,
        seoFollow: true,
        videoEmbedCode:
            '<iframe width="1415" height="796" src="https://www.youtube.com/embed/qpkI5aJ5uSU" title="NestJS Event Driven Architecture: Practical Example" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
        sku: null,
        productIdentifier: null,
        variantType: 'MULTI_VARIANT',
        galleries: [],
        category: {
            id: 'c079d7b0-5c39-40ba-abff-b1e386a2c68c',
            name: 'هایلایتر',
            slug: 'ce-هایلایتر',
            productTitlePattern:
                ' {CATEGORY_NAME} مدل  {MODEL_NAME} {BRAND_NAME}',
            description:
                '<p>هایلایتر ابزاری کاربردی برای مشخص کردن متن‌های مهم در کتاب، جزوه یا اسناد است. با رنگ‌های متنوع، مطالعه و یادآوری نکات کلیدی را آسان‌تر می‌کند.</p>',
            hiararchyParents: [
                'd0ee15ad-2535-4357-aaf4-449f475541cf',
                '2c8d3717-72ac-465a-83ca-3c94d832a210',
            ],
            hierarchyCategories: [
                {
                    name: 'لوازم تحریر',
                    slug: 'ce-لوازم-تحریر',
                },
                {
                    name: 'ابزار نوشتن',
                    slug: 'ce-ابزار-نوشتن',
                },
                {
                    name: 'هایلایتر',
                    slug: 'ce-هایلایتر',
                },
            ],
        },
        brand: {
            name: 'DOLLAR NEON',
            title: 'DOLLAR NEON',
            code: '13',
        },
        isSimpleProduct: false,
    },
    suggestedInstance: {},
    attributes: [
        {
            fieldId: '775aca02-a79b-4b0c-a8d8-9bf228540914',
            optionId: [
                '0a1e2e4e-8679-4567-8dfc-6f2b68b39367',
                '720fb782-30d6-4545-aa61-9678d3d774ce',
            ],
            value: [
                {
                    name: '2HP',
                    value: '2hp',
                    optionId: '0a1e2e4e-8679-4567-8dfc-6f2b68b39367',
                },
                {
                    name: '4HP',
                    value: '4hp',
                    optionId: '720fb782-30d6-4545-aa61-9678d3d774ce',
                },
            ],
            field: {
                name: 'عرض خط',
                type: 'select',
                fieldName: 'line-width',
            },
        },
        {
            fieldId: 'cb8cfff6-d0a8-405c-83c7-239da0d25841',
            optionId: [
                '1255c9c2-340e-4d9e-8c46-1315377f22ad',
                '1659779a-522e-478f-9c65-cebce5edca29',
            ],
            value: [
                {
                    name: 'زرد',
                    value: '#FFFF00',
                    optionId: '1255c9c2-340e-4d9e-8c46-1315377f22ad',
                },
                {
                    name: 'سیاه',
                    value: '#000000',
                    optionId: '1659779a-522e-478f-9c65-cebce5edca29',
                },
            ],
            field: {
                name: 'رنگ',
                type: 'color',
                fieldName: 'color',
            },
        },
    ],
    suggestedProductInstances: [
        {
            id: '3d452837-b7a1-4c45-947f-3585d15f03bd',
            productId: 'e560c426-e2e5-4afe-b5ed-fe09a0ca7271',
            title: ' هایلایتر مدل  هایلایتر تست pdp DOLLAR NEON',
            name: 'هایلایتر تست pdp',
            slug: 'هایلایتر-مدل--هایلایتر-تست-pdp-برند-DOLLAR-NEON-41926',
            uniqueSlug: 'ep-1775986616918-هایلایتر-تست-pdp',
            amount: 9,
            price: 12,
            priceUpdatedAt: null,
            sku: 'SKU-P-41926-100',
            templateId: null,
            productIdentifierCode: '21',
            gallery: [
                {
                    id: '7044d456-c1b4-457e-9f7d-2e4238712c71',
                    file: {
                        id: '19282e3d-2eac-41bd-8635-ccdbbde7c5b5',
                        link: 'https://api.4sough.shop/api/v1/storages/public/?fileKey=markets/2025/12/2/2f6450cd-66d8-47f0-9774-92c32733cb03.jpeg&watermark=true',
                        altText: null,
                    },
                },
                {
                    id: '0546c491-b2eb-48fc-9c1f-ddb3f780608a',
                    file: {
                        id: 'be1e05f9-37d8-44f1-8e99-8582d167f830',
                        link: 'https://api.4sough.shop/api/v1/storages/public/?fileKey=markets/2025/12/8/cec25d87-83c3-4c67-abdd-7508114b1049.jpeg&watermark=true',
                        altText: null,
                    },
                },
            ],
            store: {
                id: 'c415712d-f988-4864-837a-291df3dbd94b',
                name: 'صدر استور1',
                slug: '/',
                description: {
                    html: 'jhjhkhkjhkj\n',
                },
                address: {
                    isActive: true,
                    id: '38611459-deee-4a4f-b5c1-761b549a31aa',
                    city: {
                        id: '91a16b1b-2a68-4f7f-b67d-bc67de2ffec3',
                        name: 'مشهد',
                    },
                    state: {
                        isActive: true,
                        id: '5b4cfc72-40b1-4f80-afb9-091e51c32e2b',
                        name: 'استان خراسان رضوی',
                    },
                    country: {
                        id: '320dc200-fe46-4b44-be3c-4db4111fc04a',
                        name: 'ایران',
                    },
                },
                storeSalesCount: 2,
                storeActiveProducts: 56,
            },
            fieldsValue: [
                {
                    id: 'ed1cb62e-ee53-4155-b8d5-f1217c0995d1',
                    fieldId: 'cb8cfff6-d0a8-405c-83c7-239da0d25841',
                    type: 'color',
                    field: {
                        name: 'رنگ',
                        fieldName: 'color',
                        affectPrice: true,
                    },
                    options: [
                        {
                            name: 'سیاه',
                            value: '#000000',
                        },
                    ],
                },
                {
                    id: '2f5e82eb-f256-483a-9720-bf2aa0dfda57',
                    fieldId: '6cb81c6c-3d2f-4607-98a7-c6e218bda515',
                    type: 'select',
                    field: {
                        name: 'مواد',
                        fieldName: 'material',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'گرافیت',
                            value: 'Ghrafit',
                        },
                    ],
                },
                {
                    id: '30cc7972-4238-4857-bb4a-0169c0aea202',
                    fieldId: '00f99b20-51e7-46db-946b-7e9d264b31df',
                    type: 'select',
                    field: {
                        name: 'طرح',
                        fieldName: 'design',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'مدرن',
                            value: 'modern',
                        },
                    ],
                },
                {
                    id: 'c11119c1-1dfa-4c7c-962e-f329dfdb4609',
                    fieldId: '3d2aa207-0e6f-4166-bd7e-b19e33b6d893',
                    type: 'select',
                    field: {
                        name: 'قابل پر کردن',
                        fieldName: 'chargable',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'خیر',
                            value: 'no',
                        },
                    ],
                },
                {
                    id: 'dc2606ff-4b4d-4a90-8503-3adb633a695f',
                    fieldId: '775aca02-a79b-4b0c-a8d8-9bf228540914',
                    type: 'select',
                    field: {
                        name: 'عرض خط',
                        fieldName: 'line-width',
                        affectPrice: true,
                    },
                    options: [
                        {
                            name: '2HP',
                            value: '2hp',
                        },
                    ],
                },
                {
                    id: 'b80ac22a-e908-4ea9-94a2-85b3d1228dd1',
                    fieldId: '71527381-9e3b-48a8-b2c1-c8cb4d271d33',
                    type: 'select',
                    field: {
                        name: 'نوع نوک',
                        fieldName: 'head-type',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'سوزنی',
                            value: 'sizani',
                        },
                    ],
                },
                {
                    id: '3fea6070-2769-4854-9839-15cde168bc72',
                    fieldId: '2435a930-9da4-4378-ac80-1d0247523f60',
                    type: 'select',
                    field: {
                        name: 'نوع جوهر',
                        fieldName: 'lnk-type',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'پیگمنت',
                            value: 'pigment',
                        },
                    ],
                },
                {
                    id: 'a2999471-9775-4298-a49d-d6ee98267a18',
                    fieldId: 'a722fd56-1cc8-4dff-9f25-ab2ddf9c82ca',
                    type: 'select',
                    field: {
                        name: 'نوع درپوش',
                        fieldName: 'cap-type',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'چرخی',
                            value: 'rotary',
                        },
                    ],
                },
                {
                    id: '5f18229f-115e-49bb-9328-85cc8ac78b82',
                    fieldId: 'b47e58a5-72a1-4840-8e50-9206afe42fcc',
                    type: 'select',
                    field: {
                        name: 'قابل پاک کردن',
                        fieldName: 'remove-able',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'بله',
                            value: 'yes',
                        },
                    ],
                },
                {
                    id: '570df852-4886-453e-a09b-b6466b01605b',
                    fieldId: '68b0e518-1023-4e57-8502-eed820b6f3e2',
                    type: 'select',
                    field: {
                        name: 'شکل نوک',
                        fieldName: 'head-design',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'تخت و چکشی',
                            value: 'تخت و چکشی',
                        },
                    ],
                },
                {
                    id: '9e4306d0-ed25-413e-843f-a64c4c8e9777',
                    fieldId: '1f211efd-04e8-4e86-870b-c7c9e97d06f4',
                    type: 'select',
                    field: {
                        name: 'تعداد در بسته',
                        fieldName: 'count-in-package',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: '36',
                            value: '36',
                        },
                    ],
                },
                {
                    id: '00a7cf5f-8c9a-4395-ac5c-0ba5cc97e9d7',
                    fieldId: '26a7f20a-1b33-49cc-965b-48de9a7155c9',
                    type: 'select',
                    field: {
                        name: 'رنگ جوهر',
                        fieldName: '29',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: ' زرد ',
                            value: ' زرد ',
                        },
                    ],
                },
                {
                    id: 'ae8f2192-4125-410f-bb15-c3524845f38e',
                    fieldId: '223dee74-f91f-44ee-a84b-992777cfd904',
                    type: 'select',
                    field: {
                        name: 'دسته',
                        fieldName: '30',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'سیلیکونی',
                            value: 'سیلیکونی',
                        },
                    ],
                },
            ],
            formattedPrice: {
                min: null,
                max: null,
                fixed: {
                    value: 12,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                afterDiscount: null,
                discount: null,
            },
            currency: {
                symbol: '؋',
                name: 'Afghanistan fiat currency',
            },
        },
        {
            id: '56d9102f-3a04-4105-bf11-51c594223ab8',
            productId: 'e560c426-e2e5-4afe-b5ed-fe09a0ca7271',
            title: ' هایلایتر مدل  هایلایتر تست pdp DOLLAR NEON',
            name: 'هایلایتر تست pdp',
            slug: 'هایلایتر-مدل--هایلایتر-تست-pdp-برند-DOLLAR-NEON-41926',
            uniqueSlug: 'ep-1775986616919-هایلایتر-تست-pdp',
            amount: 43,
            price: 45,
            priceUpdatedAt: null,
            sku: 'SKU-P-41926-102',
            templateId: null,
            productIdentifierCode: '45',
            gallery: [
                {
                    id: '6cb50d72-6b8a-49f0-8511-b644d8e0b859',
                    file: {
                        id: '8626f623-8507-4689-9d1f-558a259e99a1',
                        link: 'https://api.4sough.shop/api/v1/storages/public/?fileKey=markets/2025/12/2/fb350acf-49a3-45ca-944e-407dd893b48e.jpeg&watermark=true',
                        altText: null,
                    },
                },
                {
                    id: '5762eea7-34b7-4fcc-bc9b-479e0734852d',
                    file: {
                        id: 'c009b4d4-81a5-4aa9-b267-9e031f8204f8',
                        link: 'https://api.4sough.shop/api/v1/storages/public/?fileKey=markets/2025/12/8/f350820f-5ec8-40dd-8b95-d50c6eca48f0.jpeg&watermark=true',
                        altText: null,
                    },
                },
            ],
            store: {
                id: 'c415712d-f988-4864-837a-291df3dbd94b',
                name: 'صدر استور1',
                slug: '/',
                description: {
                    html: 'jhjhkhkjhkj\n',
                },
                address: {
                    isActive: true,
                    id: '38611459-deee-4a4f-b5c1-761b549a31aa',
                    city: {
                        id: '91a16b1b-2a68-4f7f-b67d-bc67de2ffec3',
                        name: 'مشهد',
                    },
                    state: {
                        isActive: true,
                        id: '5b4cfc72-40b1-4f80-afb9-091e51c32e2b',
                        name: 'استان خراسان رضوی',
                    },
                    country: {
                        id: '320dc200-fe46-4b44-be3c-4db4111fc04a',
                        name: 'ایران',
                    },
                },
                storeSalesCount: 1,
                storeActiveProducts: 56,
            },
            fieldsValue: [
                {
                    id: '75649936-e4a0-489e-835f-266315b92da7',
                    fieldId: 'cb8cfff6-d0a8-405c-83c7-239da0d25841',
                    type: 'color',
                    field: {
                        name: 'رنگ',
                        fieldName: 'color',
                        affectPrice: true,
                    },
                    options: [
                        {
                            name: 'زرد',
                            value: '#FFFF00',
                        },
                    ],
                },
                {
                    id: '978f5f1b-813d-4f63-af4c-6461471e56bf',
                    fieldId: '6cb81c6c-3d2f-4607-98a7-c6e218bda515',
                    type: 'select',
                    field: {
                        name: 'مواد',
                        fieldName: 'material',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: ' رنگ غیر سمی ',
                            value: ' رنگ غیر سمی ',
                        },
                    ],
                },
                {
                    id: 'b11c351c-6554-4525-a9ff-1ab809abbc51',
                    fieldId: '00f99b20-51e7-46db-946b-7e9d264b31df',
                    type: 'select',
                    field: {
                        name: 'طرح',
                        fieldName: 'design',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'کارتونی',
                            value: 'کارتونی',
                        },
                    ],
                },
                {
                    id: 'aada15f0-147b-4a1b-85c6-13e3c5666293',
                    fieldId: '3d2aa207-0e6f-4166-bd7e-b19e33b6d893',
                    type: 'select',
                    field: {
                        name: 'قابل پر کردن',
                        fieldName: 'chargable',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'بلی',
                            value: 'yes',
                        },
                    ],
                },
                {
                    id: '3c743d1e-d88b-42f4-9583-50440cda1ffa',
                    fieldId: '775aca02-a79b-4b0c-a8d8-9bf228540914',
                    type: 'select',
                    field: {
                        name: 'عرض خط',
                        fieldName: 'line-width',
                        affectPrice: true,
                    },
                    options: [
                        {
                            name: '4HP',
                            value: '4hp',
                        },
                    ],
                },
                {
                    id: '0a71a642-928d-4a04-829a-650f024ca6e1',
                    fieldId: '71527381-9e3b-48a8-b2c1-c8cb4d271d33',
                    type: 'select',
                    field: {
                        name: 'نوع نوک',
                        fieldName: 'head-type',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'سوزنی',
                            value: 'sizani',
                        },
                    ],
                },
                {
                    id: '571ef3dc-eae2-467c-87ef-200068ea6a69',
                    fieldId: '2435a930-9da4-4378-ac80-1d0247523f60',
                    type: 'select',
                    field: {
                        name: 'نوع جوهر',
                        fieldName: 'lnk-type',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'پیگمنت',
                            value: 'pigment',
                        },
                    ],
                },
                {
                    id: 'a9309c87-f297-4aee-ba26-b10a92185b42',
                    fieldId: 'a722fd56-1cc8-4dff-9f25-ab2ddf9c82ca',
                    type: 'select',
                    field: {
                        name: 'نوع درپوش',
                        fieldName: 'cap-type',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'چرخی',
                            value: 'rotary',
                        },
                    ],
                },
                {
                    id: '994d4ea1-a49e-4257-8cfd-260418b83781',
                    fieldId: 'b47e58a5-72a1-4840-8e50-9206afe42fcc',
                    type: 'select',
                    field: {
                        name: 'قابل پاک کردن',
                        fieldName: 'remove-able',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'خیر',
                            value: 'no',
                        },
                    ],
                },
                {
                    id: '017e4320-26b9-4e6d-9eb5-82e130dfd5e6',
                    fieldId: '68b0e518-1023-4e57-8502-eed820b6f3e2',
                    type: 'select',
                    field: {
                        name: 'شکل نوک',
                        fieldName: 'head-design',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'چکشی',
                            value: 'چکشی',
                        },
                    ],
                },
                {
                    id: 'd7d75df6-abcd-42bb-a81b-8ccb7f5a6bce',
                    fieldId: '1f211efd-04e8-4e86-870b-c7c9e97d06f4',
                    type: 'select',
                    field: {
                        name: 'تعداد در بسته',
                        fieldName: 'count-in-package',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: '36',
                            value: '36',
                        },
                    ],
                },
                {
                    id: '98041502-0d4a-49ef-a28c-fc7ad6da02d8',
                    fieldId: '26a7f20a-1b33-49cc-965b-48de9a7155c9',
                    type: 'select',
                    field: {
                        name: 'رنگ جوهر',
                        fieldName: '29',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'سیاه',
                            value: 'سیاه',
                        },
                    ],
                },
                {
                    id: '544cb4cd-f15c-4696-bf57-95b8b23567a6',
                    fieldId: '223dee74-f91f-44ee-a84b-992777cfd904',
                    type: 'select',
                    field: {
                        name: 'دسته',
                        fieldName: '30',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'سیلیکونی',
                            value: 'سیلیکونی',
                        },
                    ],
                },
            ],
            formattedPrice: {
                min: null,
                max: null,
                fixed: {
                    value: 45,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                afterDiscount: null,
                discount: null,
            },
            currency: {
                symbol: '؋',
                name: 'Afghanistan fiat currency',
            },
        },
        {
            id: '9e15806a-a085-496d-be3b-0da829177238',
            productId: 'e560c426-e2e5-4afe-b5ed-fe09a0ca7271',
            title: ' هایلایتر مدل  هایلایتر تست pdp DOLLAR NEON',
            name: 'هایلایتر تست pdp',
            slug: 'هایلایتر-مدل--هایلایتر-تست-pdp-برند-DOLLAR-NEON-41926',
            uniqueSlug: 'ep-1775986616920-هایلایتر-تست-pdp',
            amount: 542,
            price: 124,
            priceUpdatedAt: null,
            sku: 'SKU-P-41926-101',
            templateId: null,
            productIdentifierCode: '4545',
            gallery: [
                {
                    id: 'b9590e0b-6f74-4439-9dc7-53a85912522d',
                    file: {
                        id: '2488e1ea-bedd-4db2-9abe-19bb2e07f470',
                        link: 'https://api.4sough.shop/api/v1/storages/public/?fileKey=markets/2025/12/2/b5d22c18-83b9-4cbf-80ec-3f05c52faaa3.jpeg&watermark=true',
                        altText: null,
                    },
                },
                {
                    id: '527185b6-db1e-4317-bb3d-0b2b8cd35680',
                    file: {
                        id: '82b2e1f0-ec2c-43f0-a942-ab036a403631',
                        link: 'https://api.4sough.shop/api/v1/storages/public/?fileKey=markets/2025/12/8/d2219846-7e44-462b-8951-4ea8a0a675f5.png&watermark=true',
                        altText: null,
                    },
                },
            ],
            store: {
                id: 'c415712d-f988-4864-837a-291df3dbd94b',
                name: 'صدر استور1',
                slug: '/',
                description: {
                    html: 'jhjhkhkjhkj\n',
                },
                address: {
                    isActive: true,
                    id: '38611459-deee-4a4f-b5c1-761b549a31aa',
                    city: {
                        id: '91a16b1b-2a68-4f7f-b67d-bc67de2ffec3',
                        name: 'مشهد',
                    },
                    state: {
                        isActive: true,
                        id: '5b4cfc72-40b1-4f80-afb9-091e51c32e2b',
                        name: 'استان خراسان رضوی',
                    },
                    country: {
                        id: '320dc200-fe46-4b44-be3c-4db4111fc04a',
                        name: 'ایران',
                    },
                },
                storeSalesCount: 1,
                storeActiveProducts: 56,
            },
            fieldsValue: [
                {
                    id: '5dcce580-6c63-4eee-a5a8-64de33789f51',
                    fieldId: 'cb8cfff6-d0a8-405c-83c7-239da0d25841',
                    type: 'color',
                    field: {
                        name: 'رنگ',
                        fieldName: 'color',
                        affectPrice: true,
                    },
                    options: [
                        {
                            name: 'زرد',
                            value: '#FFFF00',
                        },
                    ],
                },
                {
                    id: '4d16da83-c3c7-46f6-a23c-34dbb345c0f3',
                    fieldId: '6cb81c6c-3d2f-4607-98a7-c6e218bda515',
                    type: 'select',
                    field: {
                        name: 'مواد',
                        fieldName: 'material',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'گرافیت',
                            value: 'Ghrafit',
                        },
                    ],
                },
                {
                    id: 'c1ab0a84-1fc8-40be-afcd-595e02f1e951',
                    fieldId: '00f99b20-51e7-46db-946b-7e9d264b31df',
                    type: 'select',
                    field: {
                        name: 'طرح',
                        fieldName: 'design',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'ورزشی',
                            value: 'ورزشی',
                        },
                    ],
                },
                {
                    id: 'f8a6a1d0-bf04-4f2e-b5a1-3e54ee612d8f',
                    fieldId: '3d2aa207-0e6f-4166-bd7e-b19e33b6d893',
                    type: 'select',
                    field: {
                        name: 'قابل پر کردن',
                        fieldName: 'chargable',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'خیر',
                            value: 'no',
                        },
                    ],
                },
                {
                    id: '96df189c-dd75-460a-8e51-679a540add4f',
                    fieldId: '775aca02-a79b-4b0c-a8d8-9bf228540914',
                    type: 'select',
                    field: {
                        name: 'عرض خط',
                        fieldName: 'line-width',
                        affectPrice: true,
                    },
                    options: [
                        {
                            name: '2HP',
                            value: '2hp',
                        },
                    ],
                },
                {
                    id: 'bd1a15dc-64bc-4dc7-894a-5f881b9d4483',
                    fieldId: '71527381-9e3b-48a8-b2c1-c8cb4d271d33',
                    type: 'select',
                    field: {
                        name: 'نوع نوک',
                        fieldName: 'head-type',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'سوزنی',
                            value: 'sizani',
                        },
                    ],
                },
                {
                    id: '379c00ab-84c5-45a3-951e-a89ae63cd283',
                    fieldId: '2435a930-9da4-4378-ac80-1d0247523f60',
                    type: 'select',
                    field: {
                        name: 'نوع جوهر',
                        fieldName: 'lnk-type',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'پیگمنت',
                            value: 'pigment',
                        },
                    ],
                },
                {
                    id: 'c56222d9-adb5-4549-9a57-439c3142d1b4',
                    fieldId: 'a722fd56-1cc8-4dff-9f25-ab2ddf9c82ca',
                    type: 'select',
                    field: {
                        name: 'نوع درپوش',
                        fieldName: 'cap-type',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'بدون درپوش',
                            value: 'no-cap',
                        },
                    ],
                },
                {
                    id: 'f61ede48-e450-47f3-bcba-36b2764b93d7',
                    fieldId: 'b47e58a5-72a1-4840-8e50-9206afe42fcc',
                    type: 'select',
                    field: {
                        name: 'قابل پاک کردن',
                        fieldName: 'remove-able',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'خیر',
                            value: 'no',
                        },
                    ],
                },
                {
                    id: '2da66af6-03db-44de-8b29-2c608acc3523',
                    fieldId: '68b0e518-1023-4e57-8502-eed820b6f3e2',
                    type: 'select',
                    field: {
                        name: 'شکل نوک',
                        fieldName: 'head-design',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'چکشی',
                            value: 'چکشی',
                        },
                    ],
                },
                {
                    id: 'd3eb8446-3bee-4f56-926c-a15becb8989c',
                    fieldId: '1f211efd-04e8-4e86-870b-c7c9e97d06f4',
                    type: 'select',
                    field: {
                        name: 'تعداد در بسته',
                        fieldName: 'count-in-package',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: '36',
                            value: '36',
                        },
                    ],
                },
                {
                    id: 'e99a00d2-4c17-4dd0-a28f-7238a3dc6452',
                    fieldId: '26a7f20a-1b33-49cc-965b-48de9a7155c9',
                    type: 'select',
                    field: {
                        name: 'رنگ جوهر',
                        fieldName: '29',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'آبی، زرد، سبز، صورتی، نارنجی',
                            value: 'آبی، زرد، سبز، صورتی، نارنجی',
                        },
                    ],
                },
                {
                    id: '2a923349-73ac-40ca-9145-5aefbfb68eab',
                    fieldId: '223dee74-f91f-44ee-a84b-992777cfd904',
                    type: 'select',
                    field: {
                        name: 'دسته',
                        fieldName: '30',
                        affectPrice: false,
                    },
                    options: [
                        {
                            name: 'پلاستیک و ساده',
                            value: 'پلاستیک و ساده',
                        },
                    ],
                },
            ],
            formattedPrice: {
                min: null,
                max: null,
                fixed: {
                    value: 124,
                    currency: {
                        symbol: '؋',
                        name: 'Afghanistan fiat currency',
                    },
                },
                afterDiscount: null,
                discount: null,
            },
            currency: {
                symbol: '؋',
                name: 'Afghanistan fiat currency',
            },
        },
    ],
}

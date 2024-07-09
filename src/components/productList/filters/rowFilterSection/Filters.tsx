import { Clock, DollarCircle, Shop, Tag } from 'iconsax-react'
import type { FC } from 'react'
import ShowFilterItem from '../components/showFilterItem'
import { FilterItem } from '../types'
import ShowFilterContent from './ShowFilterContent'

interface FiltersProps {}

const Filters: FC<FiltersProps> = ({}) => {
    const brandFilterData: FilterItem = {
        id: 'd09dddb7-4722-408f-a180-dd629be78a55',
        createdAt: '2024-07-03T05:39:16.371Z',
        name: 'brand',
        fieldName: 'brand-name',
        type: 'list',
        affectPrice: false,
        categoryId: '',

        options: [
            {
                id: 'f795c877-4c7a-4e1b-9ed3-5fb2c5e5c8a7',
                createdAt: '2024-07-03T05:39:16.895Z',
                updatedAt: '2024-07-03T05:39:16.895Z',
                deletedAt: null,
                name: 'LENOVO',
                value: 'LENOVO',
                fieldId: 'd09dddb7-4722-408f-a180-dd629be78a55',
                priority: 0,
                extra: {},
            },
            {
                id: '1f6abc71-ad5a-413f-a4c7-0f91c75cde94',
                createdAt: '2024-07-03T05:39:16.670Z',
                updatedAt: '2024-07-03T05:39:16.670Z',
                deletedAt: null,
                name: 'Macbook',
                value: 'MACBOOK',
                fieldId: 'd09dddb7-4722-408f-a180-dd629be78a55',
                priority: 0,
                extra: {},
            },
            {
                id: 'f4a86bd4-7c22-4ca9-b389-f69772274f9d',
                createdAt: '2024-07-03T05:39:16.874Z',
                updatedAt: '2024-07-03T05:39:16.874Z',
                deletedAt: null,
                name: 'ASUS',
                value: 'ASUS',
                fieldId: 'd09dddb7-4722-408f-a180-dd629be78a55',
                priority: 0,
                extra: {},
            },
        ],
    }
    const priceFilterData = {
        id: 'af06f7f8-8dfc-42c1-93f9-8d2f26277781',
        createdAt: '2024-07-03T03:10:18.660Z',
        name: 'price range',
        fieldName: 'price-range',
        type: 'intNumber',
        affectPrice: false,
        categoryId: '',
        options: [
            {
                id: '739fb9e1-facf-43c3-bd9b-57a97a859ca9',
                createdAt: '2024-07-03T03:10:19.274Z',
                updatedAt: '2024-07-03T03:10:19.274Z',
                deletedAt: null,
                name: 'Max',
                value: '1000',
                fieldId: 'af06f7f8-8dfc-42c1-93f9-8d2f26277781',
                priority: 1,
                extra: {},
            },
            {
                id: '5d214461-f8d6-467e-8f61-b7e916e11c04',
                createdAt: '2024-07-03T03:10:18.970Z',
                updatedAt: '2024-07-03T03:10:18.970Z',
                deletedAt: null,
                name: 'Min',
                value: '0',
                fieldId: 'af06f7f8-8dfc-42c1-93f9-8d2f26277781',
                priority: 0,
                extra: {},
            },
        ],
    }
    const fulfillmentData = {
        id: '21c1d0a4-abc9-4cd4-99cf-43b04c75b688',
        createdAt: '2024-07-03T03:07:25.915Z',
        name: 'fulfillmentSpeed',
        fieldName: 'seller-sender',
        type: 'customRange',
        affectPrice: false,
        categoryId: '',
        options: [
            {
                id: 'b1165e4b-b639-402d-8d0d-42d97a5a72c0',
                createdAt: '2024-07-03T03:07:26.208Z',
                updatedAt: '2024-07-03T03:07:26.208Z',
                deletedAt: null,
                name: 'Yes',
                value: 'true',
                fieldId: '21c1d0a4-abc9-4cd4-99cf-43b04c75b688',
                priority: 0,
                extra: {},
            },
            {
                id: 'caefa40e-6d75-4503-b06b-ae1e22760bba',
                createdAt: '2024-07-03T03:07:26.400Z',
                updatedAt: '2024-07-03T03:07:26.400Z',
                deletedAt: null,
                name: 'No',
                value: 'false',
                fieldId: '21c1d0a4-abc9-4cd4-99cf-43b04c75b688',
                priority: 1,
                extra: {},
            },
        ],
    }
    return (
        <div className="relative z-40 flex flex-row items-center justify-start gap-2">
            <ShowFilterContent
                text="Brand"
                title="Brands"
                Arrow
                icon={<Tag size={16} />}
            >
                <ShowFilterItem data={brandFilterData} />
            </ShowFilterContent>

            <ShowFilterContent
                text="In-Store"
                title="In-Store"
                icon={<Shop size={16} />}
            >
                <ShowFilterItem data={brandFilterData} />
            </ShowFilterContent>
            <ShowFilterContent
                text="Price"
                title="Price"
                icon={<DollarCircle size={16} />}
                Arrow
            >
                <ShowFilterItem
                    className="min-w-80"
                    data={priceFilterData as FilterItem}
                />
            </ShowFilterContent>
            <ShowFilterContent
                text=" Fulfillment Speed"
                title=" Fulfillment Speed"
                icon={<Clock size={16} />}
                Arrow
            >
                <ShowFilterItem
                    data={fulfillmentData as FilterItem}
                    className="px-5"
                />
            </ShowFilterContent>
        </div>
    )
}
export default Filters

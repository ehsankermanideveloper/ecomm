import { Heart } from 'iconsax-react'
import Image from 'next/image'
import { Fragment, type FC } from 'react'
import { Button } from '../ui/button'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '../ui/navigation-right-menu'

interface WishlistHeaderProps {}

const WishlistHeader: FC<WishlistHeaderProps> = ({}) => {
    const data = [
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
    ]

    return (
        <div className="z-30">
            <NavigationMenu className="bg-transparent">
                <NavigationMenuList>
                    <NavigationMenuItem className="bg-transparent">
                        <NavigationMenuTrigger className="flex flex-row items-start bg-transparent pl-0 gap-2">
                            <Heart size="24" color="#070707" />
                            <span className="flex flex-col items-start gap-2 text-sm font-normal">
                                Recorder
                                <span className="text-base font-semibold">
                                    My items
                                </span>
                            </span>
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="overflow-hidden rounded-[8px] p-0">
                            <div className="w-[430px]">
                                <div className="w-full p-4 pt-6 text-xl font-bold -tracking-[0.4] text-[#070707]">
                                    Favorites (2)
                                </div>
                                <div className="h-[1px] w-full bg-[#e7e7e7]" />
                                <div className="flex w-full flex-col">
                                    {data.map((product, index) => (
                                        <Fragment key={product?.id}>
                                            {index > 0 && (
                                                <div  className="h-[1px] w-full bg-[#e7e7e7]" />
                                            )}
                                            <div className="flex w-full flex-row justify-start gap-2 p-4">
                                                <Image
                                                    className="h-24 w-24"
                                                    src={product.pic}
                                                    alt=""
                                                    width={94}
                                                    height={94}
                                                />
                                                <section className="mt-4 flex w-full flex-col gap-2">
                                                    <div className="flex flex-row justify-between text-base font-bold -tracking-[0.32px] text-[#070707]">
                                                        <span>
                                                            {product.name}
                                                            <span className="text-base font-light -tracking-[0.32px] text-[#101622]">
                                                                {
                                                                    product.subName
                                                                }
                                                            </span>
                                                        </span>
                                                        <span>
                                                            {`${product.price.final_price.currency}${product.price.final_price.value}`}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-row justify-between">
                                                        <span className="text-[13px] font-normal text-[#c69b08] underline">
                                                            {
                                                                product.seller
                                                                    .name
                                                            }
                                                        </span>
                                                        <span className="text-xs font-medium text-[#888] line-through">
                                                            {
                                                                product.price
                                                                    .regular_price
                                                                    .value
                                                            }
                                                        </span>
                                                    </div>
                                                    <div>
                                                        {product.properties.map(
                                                            (item) => (
                                                                <div key={item.id} className="flex flex-row justify-start gap-1 text-sm font-normal text-[#888]">
                                                                    {item.key}:
                                                                    <span className="text-sm font-medium text-[#070707]">
                                                                        {
                                                                            item.value
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )
                                                        )}
                                                    </div>
                                                </section>
                                            </div>
                                        </Fragment>
                                    ))}
                                </div>
                                <div className="h-[1px] w-full bg-[#e7e7e7]" />

                                <div className="flex flex-row items-center justify-between p-4">
                                    <Button className="w-full rounded-[12px] border-[#3570db] bg-[#3570db] px-3 py-5 text-base font-semibold text-[#fff]">
                                        View All Favorites
                                    </Button>
                                </div>
                            </div>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </div>
    )
}
export default WishlistHeader

import Image from 'next/image'
import { Fragment, type FC } from 'react'
import ShoppingCartIcon from '../ShoppingCartIcon.tsx'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '../ui/navigation-right-menu'
import { Button } from '../ui/button'
import { Add, Minus, Trash } from 'iconsax-react'

interface CartHeaderProps {}

const CartHeader: FC<CartHeaderProps> = ({}) => {
    const data = [
        {
            id: 'MacBookPro-2222',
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
            id: 'MacBookPro-2223',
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
        <div className="relative z-30">
            <NavigationMenu className="bg-transparent">
                <NavigationMenuList>
                    <NavigationMenuItem className="bg-transparent">
                        <NavigationMenuTrigger className="flex flex-row items-start bg-transparent pl-0">
                            <ShoppingCartIcon />
                            <span className="flex flex-col items-start gap-2 text-sm font-normal">
                                Cart
                                <span className="text-base font-semibold">
                                    $1,350
                                </span>
                            </span>
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <div className="w-[430px]">
                                <div className="w-full p-4 pt-6 text-xl font-bold -tracking-[0.4] text-[#070707]">
                                    Cart (3)
                                </div>
                                <div className="h-[1px] w-full bg-[#e7e7e7]" />
                                <div className="flex w-full flex-col">
                                    {data.map((product, index) => (
                                        <Fragment key={product.id}>
                                            {index > 0 && (
                                                <div className="h-[1px] w-full bg-[#e7e7e7]" />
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
                                                                <div key={item?.id} className="flex flex-row justify-start gap-1 text-sm font-normal text-[#888]">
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
                                                    <div className="flex w-full flex-row justify-between">
                                                        <div className="flex flex-row items-center justify-start font-semibold text-[#454545]">
                                                            <Button
                                                                className="rounded-r-none border-[#b0b0b0]"
                                                                variant="outline"
                                                                size="icon"
                                                            >
                                                                <Minus className="h-5 w-5" />
                                                            </Button>
                                                            <Button
                                                                variant="outline"
                                                                size="icon"
                                                                className="cursor-default rounded-none border-l-0 border-r-0 border-[#b0b0b0] text-sm hover:bg-white"
                                                            >
                                                                3
                                                            </Button>
                                                            <Button
                                                                className="rounded-l-none border-[#b0b0b0]"
                                                                variant="outline"
                                                                size="icon"
                                                            >
                                                                <Add className="h-5 w-5" />
                                                            </Button>
                                                        </div>
                                                        <div>
                                                            <Button
                                                                className="border-[#b0b0b0]"
                                                                variant="outline"
                                                                size="icon"
                                                            >
                                                                <Trash className="h-5 w-5 text-[#df5d54]" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </section>
                                            </div>
                                        </Fragment>
                                    ))}
                                </div>
                                <div className="h-[1px] w-full bg-[#e7e7e7]" />
                                <div className="flex flex-row items-center justify-between p-4">
                                    <div className="flex flex-col justify-start text-lg font-normal text-[#888]">
                                        Total
                                        <span className="text-xl font-bold text-[#070707]">
                                            $2,517.60
                                        </span>
                                    </div>
                                    <Button className="w-[160px] rounded-[12px] border-[#3570db] bg-[#3570db] px-3 py-5 text-base font-semibold text-[#fff]">
                                        Checkout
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
export default CartHeader

'use client'
import Image from 'next/image'
import { Fragment, useEffect, type FC } from 'react'

import ShoppingCartIcon from '@/components/ShoppingCartIcon.tsx'

import { Trash } from 'iconsax-react'

import { Button } from '@/components/ui/button'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Link } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { getCartData, selectCart } from '@/redux/cart/cartSlice'
import { useAppDispatch } from '@/redux/store'
import { useSelector } from 'react-redux'
import ShowItemQuantity from './components/ShowItemQuantity'
import { useTranslations } from 'next-intl'
import useDir from '@/hooks/useDir'
import ShowPrice from '@/components/showPrice'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'

interface CartHeaderProps {}

const CartHeader: FC<CartHeaderProps> = ({}) => {
    const dispatch = useAppDispatch()
    const dir = useDir()

    const { cart, updateCartItemQuantity, deleteItemFromCart } =
        useCartActions()

    const cartT = useTranslations('header.cart')
    const t = useTranslations()

    useEffect(() => {
        dispatch(getCartData())
    }, [])

    const handleUpdateQuantity = ({
        itemId,
        qty,
    }: {
        itemId: string
        qty: number
    }) => {
        updateCartItemQuantity.mutate({ itemId, qty })
    }

    const handleDeleteItem = ({ itemId }: { itemId: string }) => {
        deleteItemFromCart(itemId)
    }
    const ShowPopover = () => {
        return (
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="outline">Open popover</Button>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                    {t('cart-is-empty')}
                </PopoverContent>
            </Popover>
        )
    }
    return (
        <div className="relative">
            <NavigationMenu className="bg-transparent" dir={dir}>
                <NavigationMenuList>
                    <NavigationMenuItem className="bg-transparent">
                        <NavigationMenuTrigger className="flex items-center gap-2 ps-0 text-base-black hover:bg-transparent data-[state=open]:bg-transparent">
                            <ShoppingCartIcon />
                            {cartT('title')}
                        </NavigationMenuTrigger>

                        {(cart?.cartItems?.length ?? 0) == 0 ? (
                            <NavigationMenuContent>
                                <div className='bg-white p-5 w-[16.875rem] m-auto flex flex-row  justify-center'>

                                {t('cart-is-empty')}
                                </div>
                            </NavigationMenuContent>
                        ) : (
                            <NavigationMenuContent>
                                <div className="flex max-h-[28rem] w-[26.875rem] flex-col overflow-hidden">
                                    <div className="sticky top-0 w-full bg-white p-4 py-6 text-xl font-bold text-gray-950 shadow">
                                        {cartT('title')} (
                                        {cart?.cartItems?.length ?? 0})
                                    </div>

                                    {cart?.cartItems && (
                                        <>
                                            <div className="max-h-[20rem] w-full overflow-y-auto">
                                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                                <div className="flex w-full flex-col">
                                                    {cart?.cartItems?.map(
                                                        (product, index) => (
                                                            <Fragment
                                                                key={product.id}
                                                            >
                                                                {index > 0 && (
                                                                    <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                                                )}
                                                                <div className="flex w-full justify-start gap-2 p-4">
                                                                    <Image
                                                                        priority={
                                                                            false
                                                                        }
                                                                        className="h-24 w-24"
                                                                        src={
                                                                            product
                                                                                ?.productInstance
                                                                                ?.product
                                                                                ?.galleries?.[0]
                                                                                ?.file
                                                                                ?.link
                                                                        }
                                                                        alt=""
                                                                        width={
                                                                            94
                                                                        }
                                                                        height={
                                                                            94
                                                                        }
                                                                    />
                                                                    <section className="mt-4 flex w-full flex-col gap-2">
                                                                        <div className="flex justify-between text-base font-bold text-[#070707]">
                                                                            <Link
                                                                                // @ts-expect-error
                                                                                href={`/product/${product.productInstance.product.id}/${product.productInstance.slug}`}
                                                                            >
                                                                                <span>
                                                                                    {
                                                                                        product
                                                                                            ?.productInstance
                                                                                            ?.product
                                                                                            ?.name
                                                                                    }{' '}
                                                                                    <span className="text-base font-light text-[#101622]">
                                                                                        {
                                                                                            product
                                                                                                ?.productInstance
                                                                                                ?.product
                                                                                                ?.modelName
                                                                                        }
                                                                                    </span>
                                                                                </span>
                                                                            </Link>
                                                                            <span>
                                                                                <ShowPrice
                                                                                    price={
                                                                                        product
                                                                                            ?.productInstance
                                                                                            ?.formattedPrice
                                                                                    }
                                                                                />
                                                                            </span>
                                                                        </div>
                                                                        <div className="flex justify-between">
                                                                            <span className="text-[0.8125rem] font-normal text-[#c69b08]">
                                                                                {
                                                                                    product
                                                                                        ?.productInstance
                                                                                        ?.store
                                                                                        ?.name
                                                                                }
                                                                            </span>
                                                                            {/* <span className="text-xs font-medium text-[#888] line-through">
                                                                    {
                                                                        product
                                                                            ?.productInstance
                                                                            ?.price
                                                                    }
                                                                </span> */}
                                                                        </div>
                                                                        <div>
                                                                            {product.productInstance.fieldsValue.map(
                                                                                (
                                                                                    item
                                                                                ) => (
                                                                                    <div
                                                                                        key={
                                                                                            item?.id
                                                                                        }
                                                                                        className="flex flex-row items-center justify-start gap-1 text-sm font-normal text-[#888]"
                                                                                    >
                                                                                        {
                                                                                            item
                                                                                                ?.field
                                                                                                ?.name
                                                                                        }

                                                                                        :
                                                                                        {item?.type ===
                                                                                        'color' ? (
                                                                                            <span
                                                                                                className="h-4 w-4 rounded-full"
                                                                                                style={{
                                                                                                    backgroundColor:
                                                                                                        item?.value,
                                                                                                }}
                                                                                            ></span>
                                                                                        ) : (
                                                                                            <span className="font-medium text-[#070707]">
                                                                                                {
                                                                                                    item?.value
                                                                                                }
                                                                                            </span>
                                                                                        )}
                                                                                    </div>
                                                                                )
                                                                            )}
                                                                        </div>
                                                                        <div className="flex w-full flex-row justify-between">
                                                                            <ShowItemQuantity
                                                                                product={
                                                                                    product
                                                                                }
                                                                            />
                                                                            <div>
                                                                                <Button
                                                                                    onClick={() =>
                                                                                        handleDeleteItem(
                                                                                            {
                                                                                                itemId: product?.id,
                                                                                            }
                                                                                        )
                                                                                    }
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
                                                        )
                                                    )}
                                                </div>
                                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                            </div>

                                            <div className="sticky bottom-0 flex flex-row items-center justify-between bg-white p-4 shadow-xs-dark">
                                                <div className="flex flex-col justify-start text-lg font-normal text-[#888]">
                                                    {t('total')}
                                                    <span className="text-xl font-bold text-[#070707]">
                                                        <ShowPrice
                                                            price={
                                                                cart?.summary
                                                                    ?.total
                                                            }
                                                        />{' '}
                                                    </span>
                                                </div>
                                                {cart?.cartItems?.length > 0 ? (
                                                    <Link href={'/cart'}>
                                                        <Button className="w-[10rem] rounded-[0.75rem] border-primary-600 bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff]">
                                                            {t('checkout')}
                                                        </Button>
                                                    </Link>
                                                ) : (
                                                    <Button
                                                        disabled
                                                        className="w-[10rem] rounded-[0.75rem] border-primary-600 bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff]"
                                                    >
                                                        {t('checkout')}
                                                    </Button>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </NavigationMenuContent>
                        )}
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </div>
    )
}
export default CartHeader

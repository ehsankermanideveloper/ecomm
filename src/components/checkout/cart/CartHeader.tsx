'use client'
import Image from 'next/image'
import { Fragment, useEffect, type FC } from 'react'

import ShoppingCartIcon from '@/components/ShoppingCartIcon.tsx'

import { Add, Minus, Trash } from 'iconsax-react'

import { Button } from '@/components/ui/button'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-right-menu'
import { Link } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { getCartData, selectCart } from '@/redux/cart/cartSlice'
import { useAppDispatch } from '@/redux/store'
import { useSelector } from 'react-redux'

interface CartHeaderProps {}

const CartHeader: FC<CartHeaderProps> = ({}) => {
    const dispatch = useAppDispatch()
    const { cart, error, isLoading } = useSelector(selectCart)
    const { updateCartItemQuantity, deleteItemFromCart } = useCartActions()

    useEffect(() => {
        dispatch(getCartData())
    }, [dispatch])

    const handleUpdateQuantity = ({
        itemId,
        type,
        qty,
    }: {
        type: 'add' | 'minus'
        itemId: string
        qty: number
    }) => {
        if (type === 'add') updateCartItemQuantity({ itemId, qty: qty + 1 })
        else if (type === 'minus' && qty > 1)
            updateCartItemQuantity({ itemId, qty: qty - 1 })
    }

    const handleDeleteItem = ({ itemId }: { itemId: string }) => {
        deleteItemFromCart(itemId)
    }

    return (
        <div className="relative z-30">
            <NavigationMenu className="bg-transparent">
                <NavigationMenuList>
                    <NavigationMenuItem className="bg-transparent">
                        <NavigationMenuTrigger className="flex flex-row items-start gap-2 bg-transparent pl-0">
                            <ShoppingCartIcon
                                numberOfItems={cart?.cartItems?.length}
                            />
                            <span className="flex flex-col items-start gap-2 text-sm font-normal">
                                Cart
                                <span className="text-base font-semibold">
                                    {`${cart?.summary?.total > 0 ? '$' + cart?.summary?.total : ''} `}
                                </span>
                            </span>
                        </NavigationMenuTrigger>

                        <NavigationMenuContent>
                            <div className="w-[430px]">
                                <div className="w-full p-4 pt-6 text-xl font-bold -tracking-[0.4] text-[#070707]">
                                    Cart ({cart?.cartItems?.length ?? 0})
                                </div>
                                <div className="h-[1px] w-full bg-[#e7e7e7]" />
                                <div className="flex w-full flex-col">
                                    {cart?.cartItems?.length > 0 &&
                                        cart?.cartItems?.map(
                                            (product, index) => (
                                                <Fragment key={product.id}>
                                                    {index > 0 && (
                                                        <div className="h-[1px] w-full bg-[#e7e7e7]" />
                                                    )}
                                                    <div className="flex w-full flex-row justify-start gap-2 p-4">
                                                        <Image
                                                            className="h-24 w-24"
                                                            src={
                                                                product
                                                                    ?.productInstance
                                                                    ?.product
                                                                    ?.galleries?.[0]
                                                                    ?.file?.link
                                                            }
                                                            alt=""
                                                            width={94}
                                                            height={94}
                                                        />
                                                        <section className="mt-4 flex w-full flex-col gap-2">
                                                            <div className="flex flex-row justify-between text-base font-bold -tracking-[0.32px] text-[#070707]">
                                                                <Link
                                                                    href={`/product/${product.productInstance.product.id}/${product.productInstance.slug}`}
                                                                >
                                                                    <span>
                                                                        {
                                                                            product
                                                                                ?.productInstance
                                                                                ?.product
                                                                                ?.name
                                                                        }
                                                                        <span className="text-base font-light -tracking-[0.32px] text-[#101622]">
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
                                                                    {`$${product.productInstance.price}`}
                                                                </span>
                                                            </div>
                                                            <div className="flex flex-row justify-between">
                                                                <span className="text-[13px] font-normal text-[#c69b08] underline">
                                                                    {
                                                                        product
                                                                            ?.productInstance
                                                                            ?.store
                                                                            ?.name
                                                                    }
                                                                </span>
                                                                <span className="text-xs font-medium text-[#888] line-through">
                                                                    {
                                                                        product
                                                                            ?.productInstance
                                                                            ?.price
                                                                    }
                                                                </span>
                                                            </div>
                                                            <div>
                                                                {product.productInstance.fieldsValue.map(
                                                                    (item) => (
                                                                        <div
                                                                            key={
                                                                                item?.id
                                                                            }
                                                                            className="flex flex-row justify-start gap-1 text-sm font-normal text-[#888]"
                                                                        >
                                                                            {
                                                                                item
                                                                                    ?.field
                                                                                    ?.name
                                                                            }
                                                                            :
                                                                            <span className="text-sm font-medium text-[#070707]">
                                                                                {
                                                                                    item?.value
                                                                                }
                                                                            </span>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            <div className="flex w-full flex-row justify-between">
                                                                <div className="flex flex-row items-center justify-start font-semibold text-[#454545]">
                                                                    <Button
                                                                        onClick={() =>
                                                                            handleUpdateQuantity(
                                                                                {
                                                                                    itemId: product?.id,
                                                                                    qty: product?.qty,
                                                                                    type: 'minus',
                                                                                }
                                                                            )
                                                                        }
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
                                                                        {
                                                                            product?.qty
                                                                        }
                                                                    </Button>
                                                                    <Button
                                                                        className="rounded-l-none border-[#b0b0b0]"
                                                                        variant="outline"
                                                                        size="icon"
                                                                        onClick={() =>
                                                                            handleUpdateQuantity(
                                                                                {
                                                                                    itemId: product?.id,
                                                                                    qty: product?.qty,
                                                                                    type: 'add',
                                                                                }
                                                                            )
                                                                        }
                                                                    >
                                                                        <Add className="h-5 w-5" />
                                                                    </Button>
                                                                </div>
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
                                <div className="h-[1px] w-full bg-[#e7e7e7]" />
                                <div className="flex flex-row items-center justify-between p-4">
                                    <div className="flex flex-col justify-start text-lg font-normal text-[#888]">
                                        Total
                                        <span className="text-xl font-bold text-[#070707]">
                                            {`${cart?.summary?.total > 0 ? '$' : ''} ${cart?.summary?.total}`}
                                        </span>
                                    </div>
                                    <Link href={'/cart'}>
                                        <Button className="w-[160px] rounded-[12px] border-[#3570db] bg-[#3570db] px-3 py-5 text-base font-semibold text-[#fff]">
                                            Checkout
                                        </Button>
                                    </Link>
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

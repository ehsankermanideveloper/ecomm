'use client'
import PopoverCustom from '@/components/popover'
import ShoppingCartIcon from '@/components/ShoppingCartIcon.tsx'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Link } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { Trash } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Fragment, useEffect, type FC } from 'react'
import ShowItemQuantity from './components/ShowItemQuantity'
import PaymentNotice from './components/PaymentNotice'
import ShowItemProperties from './components/ShowItemProperties'
import { CartData, setCart } from '@/redux/cart/cartSlice'
import { useDispatch } from 'react-redux'

interface CartHeaderProps {
    initialCart?: CartData | null
}

const CartHeader: FC<CartHeaderProps> = ({ initialCart }) => {
    const t = useTranslations()
    const dispatch = useDispatch()

    const { cart, deleteItemFromCart } = useCartActions()

    useEffect(() => {
        if (initialCart) {
            dispatch(setCart(initialCart))
        }
    }, [initialCart, dispatch])

    const handleDeleteItem = ({ itemId }: { itemId: string }) => {
        deleteItemFromCart?.mutateAsync(itemId)
    }

    return (
        <PopoverCustom>
            <PopoverTrigger className="data-[state=open] flex items-center gap-2 ps-0 text-base-black hover:!bg-transparent">
                <ShoppingCartIcon />
                {/* {t('cart')} */}
            </PopoverTrigger>

            {(cart?.cartItems?.length ?? 0) == 0 ? (
                <PopoverContent className="relative m-auto flex w-[16.875rem] flex-row justify-center bg-white p-5">
                    {t('cart-is-empty')}
                </PopoverContent>
            ) : (
                <PopoverContent className="relative flex max-h-[30rem] w-[25rem] flex-col gap-4 overflow-hidden bg-white p-4">
                    <div className="sticky top-0 w-full text-xl font-bold text-grayscale-950">
                        {t('shopping-cart')} (
                        {cart?.cartItems?.length
                            ? `${cart?.cartItems?.length} ${t('total')} `
                            : 0}
                        )
                    </div>
                    <div className="flex h-full flex-col gap-4 overflow-y-auto">
                        {cart?.cartItems?.map((product, index) => (
                            <Fragment key={product?.id}>
                                {index > 0 && (
                                    <hr className="w-full border-t border-grayscale-300" />
                                )}
                                <div
                                    key={product?.id}
                                    className="flex flex-col items-center justify-start gap-2"
                                >
                                    <div className="flex w-full justify-start gap-2">
                                         <Image
                   loading="lazy"
                                            priority={false}
                                            className="h-20 w-20 rounded-lg bg-[#F2F2F2]"
                                            src={
                                                product?.productInstance
                                                    ?.gallery?.[0]?.file
                                                    ?.link ?? ''
                                            }
                                            alt=""
                                            width={80}
                                            height={80}
                                        />
                                        <section className="flex w-full flex-col justify-between">
                                            <div className="line-clamp-2 flex justify-between overflow-hidden text-ellipsis text-xs font-semibold text-grayscale-950">
                                                <Link
                                                    // @ts-expect-error
                                                    href={`/product/${product.productInstance.slug}`}
                                                    className='font-yakanEnNum'
                                                >
                                                    {`${product?.productInstance?.product?.name}  ${t('code')} ${product?.productInstance?.product?.code}`}
                                                    {/* <span className="text-base font-light text-[#101622]">
                                                                {
                                                                    product
                                                                    ?.productInstance
                                                                    ?.product
                                                                    ?.modelName
                                                                    }
                                                                    </span> */}
                                                </Link>
                                            </div>
                                            <ShowItemProperties
                                                fieldsValue={
                                                    product?.productInstance
                                                        ?.fieldsValue
                                                }
                                            />
                                            <ShowPrice
                                                className="text-sm font-bold"
                                                price={
                                                    product?.productInstance
                                                        ?.formattedPrice
                                                }
                                            />
                                        </section>
                                    </div>
                                    <div className="flex w-full flex-row justify-between">
                                        <ShowItemQuantity product={product} />

                                        <Button
                                            onClick={() =>
                                                handleDeleteItem({
                                                    itemId: product?.id,
                                                })
                                            }
                                            className="h-9 w-9 border-[#b0b0b0]"
                                            variant="outline"
                                            size="icon"
                                        >
                                            <Trash className="h-5 w-5 text-error-500" />
                                        </Button>
                                    </div>
                                </div>
                            </Fragment>
                        ))}
                    </div>

                    <div className="flex flex-row justify-between text-xs font-semibold text-grayscale-950">
                        <span>{t('subtotal')}</span>
                        <ShowPrice
                            className="text-base font-bold"
                            price={cart?.summary?.subTotal}
                        />{' '}
                    </div>
                    <PaymentNotice />

                    <Link
                        href={{
                            pathname: '/cart',
                        }}
                    >
                        <Button className="h-8 w-full rounded-[0.75rem] border-primary-600 bg-primary-600 text-base font-semibold text-[#fff]">
                            {t('proceed-to-checkout')}
                        </Button>
                    </Link>
                </PopoverContent>
            )}
        </PopoverCustom>
    )
}
export default CartHeader

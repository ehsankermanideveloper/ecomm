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
import { Fragment, type FC } from 'react'
import ShowItemQuantity from './components/ShowItemQuantity'

interface CartHeaderProps {}

const CartHeader: FC<CartHeaderProps> = ({}) => {
    const { cart, deleteItemFromCart } = useCartActions()

    const cartT = useTranslations()
    const t = useTranslations()

    const handleDeleteItem = ({ itemId }: { itemId: string }) => {
        deleteItemFromCart?.mutateAsync(itemId)
    }

    return (
        <PopoverCustom>
            <PopoverTrigger className="data-[state=open] flex items-center gap-2 ps-0 text-base-black hover:!bg-transparent">
                <ShoppingCartIcon />
                {cartT('cart')}
            </PopoverTrigger>

            {(cart?.cartItems?.length ?? 0) == 0 ? (
                <PopoverContent className="relative m-auto flex w-[16.875rem] flex-row justify-center bg-white p-5">
                    {t('cart-is-empty')}
                </PopoverContent>
            ) : (
                <PopoverContent className="relative flex max-h-[28rem] w-[26.875rem] flex-col overflow-hidden p-0">
                    <div className="sticky top-0 w-full bg-white p-4 py-6 text-xl font-bold text-gray-950 shadow">
                        {cartT('cart')} ({cart?.cartItems?.length ?? 0})
                    </div>

                    {cart?.cartItems && (
                        <>
                            <div className="max-h-[20rem] w-full overflow-y-auto">
                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                <div className="flex w-full flex-col">
                                    {cart?.cartItems?.map((product, index) => (
                                        <Fragment key={product.id}>
                                            {index > 0 && (
                                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                            )}
                                            <div className="flex w-full justify-start gap-2 p-4">
                                                <Image
                                                    priority={false}
                                                    className="h-24 w-24"
                                                    src={
                                                        product?.productInstance
                                                            ?.product
                                                            ?.galleries?.[0]
                                                            ?.file?.link
                                                    }
                                                    alt=""
                                                    width={94}
                                                    height={94}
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
                                                        {product
                                                            ?.productInstance
                                                            ?.fieldsValue
                                                            ?.length ? (
                                                            <ul className="grid w-full list-disc grid-cols-1 gap-y-2.5 text-wrap ps-5">
                                                                {product?.productInstance?.fieldsValue?.map(
                                                                    ({
                                                                        id,
                                                                        field,
                                                                        type,
                                                                        options,
                                                                    }) => (
                                                                        <li
                                                                            className="flex flex-row items-center justify-start capitalize"
                                                                            key={`specification-item-${id}`}
                                                                        >
                                                                            <span className="font-semibold">
                                                                                {
                                                                                    field?.name
                                                                                }

                                                                                :
                                                                            </span>
                                                                            <span className="ms-1 text-wrap">
                                                                                {type ===
                                                                                    'select' &&
                                                                                    options
                                                                                        ?.map(
                                                                                            (
                                                                                                item
                                                                                            ) =>
                                                                                                item?.value
                                                                                        )
                                                                                        .join(
                                                                                            ', '
                                                                                        )}
                                                                            </span>

                                                                            {type ===
                                                                                'color' &&
                                                                                options?.map(
                                                                                    (
                                                                                        item
                                                                                    ) => (
                                                                                        <div
                                                                                            className="h-5 w-5 rounded-full"
                                                                                            style={{
                                                                                                backgroundColor:
                                                                                                    item?.value,
                                                                                            }}
                                                                                        />
                                                                                    )
                                                                                )}

                                                                            <span className="ms-1 text-wrap">
                                                                                {type ===
                                                                                    'multi_select' &&
                                                                                    options
                                                                                        ?.map(
                                                                                            (
                                                                                                item
                                                                                            ) =>
                                                                                                item?.value
                                                                                        )
                                                                                        .join(
                                                                                            ', '
                                                                                        )}
                                                                            </span>
                                                                        </li>
                                                                    )
                                                                )}
                                                            </ul>
                                                        ) : (
                                                            <p>
                                                                {t(
                                                                    'not-specification'
                                                                )}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="flex w-full flex-row justify-between">
                                                        <ShowItemQuantity
                                                            product={product}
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
                                    ))}
                                </div>
                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                            </div>

                            <div className="sticky bottom-0 flex flex-row items-center justify-between bg-white p-4 shadow-xs-dark">
                                <div className="flex flex-col justify-start text-lg font-normal text-[#888]">
                                    {t('total')}
                                    <span className="text-xl font-bold text-[#070707]">
                                        <ShowPrice
                                            price={cart?.summary?.total}
                                        />{' '}
                                    </span>
                                </div>
                                {cart?.cartItems?.length > 0 ? (
                                    <Link
                                        href={{
                                            pathname: '/cart',
                                        }}
                                    >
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
                </PopoverContent>
            )}
        </PopoverCustom>
    )
}
export default CartHeader

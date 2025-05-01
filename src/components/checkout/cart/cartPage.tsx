'use client'
import Image from 'next/image'
import { useState, type FC } from 'react'

import Modal2 from '@/components/modals/modal2'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { CartItem } from '@/redux/cart/cartSlice'
import { Shop, Trash } from 'iconsax-react'
import ShowItemQuantity from './components/ShowItemQuantity'
import { useTranslations } from 'next-intl'

interface CartPageProps {
    className?: string
    useActions?: typeof useCartActions
}

const CartPage: FC<CartPageProps> = ({
    className,
    useActions = useCartActions,
}) => {
    const t = useTranslations()
    const [productId, setProductId] = useState<string | undefined>()
    const { cart, deleteItemFromCart } = useCartActions()

    const handleDeleteItem = ({ itemId }: { itemId: string }) => {
        deleteItemFromCart?.mutateAsync(itemId)
    }

    const ShowItem = () => {
        return cart?.cartItems?.map((product, index) => (
            <>
                {index > 0 && (
                    <hr className="w-full border-t border-grayscale-300" />
                )}
                <div
                    key={product?.id}
                    className="flex flex-col items-center justify-start gap-2"
                >
                    <div className="flex w-full justify-start gap-2">
                        <Image
                            priority={false}
                            className="h-28 w-28 rounded-lg bg-gray-400"
                            src={
                                product?.productInstance?.product
                                    ?.galleries?.[0]?.file?.link
                            }
                            alt=""
                            width={104}
                            height={104}
                        />
                        <section className="flex w-full flex-col justify-between">
                            <div className="line-clamp-2 flex justify-between overflow-hidden text-ellipsis text-base font-semibold text-grayscale-950 lg:line-clamp-1">
                                <Link
                                    // @ts-expect-error
                                    href={`/product/${product.productInstance.product.id}/${product.productInstance.slug}`}
                                >
                                    {product?.productInstance?.product?.name}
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
                            <div className="flex w-full flex-col justify-between lg:flex-row">
                                <div className="flex flex-row items-center justify-start gap-1 rounded-lg text-sm text-grayscale-950">
                                    {t('store') + ': '}
                                    <span className="font-semibold text-warning-600">
                                        {product?.productInstance?.store?.name}
                                    </span>
                                </div>

                                <ShowPrice
                                    className="text-sm font-bold"
                                    price={
                                        product?.productInstance?.formattedPrice
                                    }
                                />
                            </div>
                            {/* <div>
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
                                                                                                        </div> */}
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
                            <Trash className="h-5 w-5 text-[#df5d54]" />
                        </Button>
                    </div>
                </div>
            </>
        ))
    }

    const ConponentDelete = () => (
        <>
            <div className="absolute top-2 flex aspect-square w-12 items-center justify-center rounded-full bg-error-50">
                <div className="flex aspect-square w-8 items-center justify-center rounded-full bg-error-100">
                    <Trash className="h-5 w-5 text-[#df5d54]" />
                </div>
            </div>
            <div className="flex flex-col gap-3 pt-10">
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('delete-product')}
                </p>
                <p className="text-sm text-grayscale-700">
                    {t('delete-product-message')}
                </p>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        className="text-grayscale-700"
                        onClick={() => {
                            setProductId(undefined)
                        }}
                    >
                        {t('cancel')}
                    </Button>
                    <Button
                        variant="destructive"
                        className="text-white"
                        onClick={() => {
                            if (productId)
                                deleteItemFromCart
                                    ?.mutateAsync(productId)
                                    .then((res) => {
                                        if (res.success) setProductId(undefined)
                                    })
                        }}
                    >
                        {deleteItemFromCart?.isPending
                            ? t('deleting')
                            : t('delete-product')}
                    </Button>
                </div>
            </div>
        </>
    )
    return (
        <>
            <div className={cn('w-full space-y-4 divide-y pb-4', className)}>
                <div className="mx-auto flex w-full max-w-96 flex-col justify-start gap-4 lg:max-w-full lg:p-6">
                    <ShowItem />
                </div>
                {/* {cart?.cartItems?.map((product) => (
                    <RenderProductItem key={product.id} {...product} />
                ))} */}
            </div>

            <Modal2
                open={productId ? true : false}
                onClose={() => setProductId(undefined)}
                trigger=""
                modalName=""
                className="h-auto max-w-[30rem]"
                component={<ConponentDelete />}
            />
        </>
    )
}

export default CartPage

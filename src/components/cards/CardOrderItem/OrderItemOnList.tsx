'use client'
import ButtonModal from '@/components/buttons/modal'
import { cardOrderContext } from '@/components/dashboard/order/details'
import { CheckBox } from '@/components/form'
import Image from '@/components/image'
import ReviewCount from '@/components/product/reviewCount'
import ShowPrice from '@/components/showPrice'
import { OrderItems, ResultOrder } from '@/queries/order/type'
import { Edit2, Message } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useContext, useState } from 'react'

export type CardOrderItemProps = {
    itemData: ResultOrder['items']
    orderIs: string
}

export default function OrderItemOnList({
    id,
    product,
    productInstance,
    qty,
    status,
    store,
}: OrderItems) {
    const t = useTranslations()
    const { slug, code } = useParams()
    const ctx = useContext(cardOrderContext)
    const repurchase = ctx?.repurchase
    const returnList = ctx?.returnList
    const setReturnList = ctx?.setReturnList
    const review = productInstance?.reviews

    const [checked, setChecked] = useState(false)

    const colors = productInstance?.fieldsValue?.filter(
        (v) => v.type === 'color'
    )[0]

    const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.currentTarget.checked) {
            setReturnList([
                ...returnList,
                { id, product, productInstance, qty, status, store },
            ])
        } else {
            setReturnList(returnList?.filter((item) => item.id !== id))
        }
    }

    return (
        <>
            <div className="flex items-center gap-3">
                {repurchase && (
                    <CheckBox
                        onChange={(e) => handleCheckbox(e)}
                        checked={checked}
                        setChecked={setChecked}
                    />
                )}
                <div className="flex w-full flex-row items-center justify-start gap-2 lg:gap-4">
                    <Image
                        src={product?.galleries?.[0]?.file?.link ?? ''}
                        alt=""
                        width={200}
                        height={200}
                        className="h-16 w-16 rounded-md"
                    />
                    <div className="flex w-full flex-col gap-2.5 text-[#252525]">
                        <p className="max-w-[80%] truncate text-xs font-semibold lg:text-base">
                            {`${productInstance?.title} `}
                        </p>
                        <div className="flex w-full flex-col gap-1.5 lg:flex-row">
                            <div className="flex flex-row justify-start gap-3">
                                <div className="flex items-center gap-1 text-[#888888] lg:hidden">
                                    {t('price')}:
                                    <span className="text-black">
                                        <ShowPrice
                                            price={
                                                productInstance?.formattedPrice
                                            }
                                        />
                                    </span>
                                </div>
                                <div className="flex items-center gap-1 text-[#888888]">
                                    <span className="text-sm text-warning-600">
                                        {store?.name}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-row items-start gap-2 text-sm font-medium">
                                <div className="flex items-center gap-1 text-[#888888]">
                                    {t('color')}:
                                    <span
                                        className="ms-1 aspect-square w-4 rounded-full"
                                        style={{
                                            backgroundColor: colors?.value,
                                        }}
                                    />
                                    <span className="text-black">
                                        {colors?.option?.name}
                                    </span>
                                </div>
                                <span>{t('warranty-12')}</span>
                            </div>
                        </div>
                    </div>
                    <span className="hidden text-lg font-bold text-black lg:flex">
                        <ShowPrice price={productInstance?.formattedPrice} />
                    </span>
                </div>
            </div>
            {slug === 'delivered' && code && (
                <div className="flex items-center">
                    <ReviewCount
                        rate={4.6}
                        title={t('review-point')}
                        instanceSlug={productInstance?.slug ?? ''}
                    />

                    <ButtonModal
                        activeModal="write-reviews"
                        query={`?productInstanceId=${productInstance?.id}?type=edit`}
                        className={`ms-auto flex items-center gap-2.5 rounded-xl border bg-white px-5 py-2.5 font-semibold text-primary-600 ${review?.length ? 'border-[#FDF4F3] bg-[#FDF4F3] text-[#AA332B]' : 'border-[#2B59C3] bg-[#2B59C3] text-white'}`}
                        style={{
                            boxShadow: `0px 1px 2px 0px ${review?.length ? '#1018280D' : '#1018280D'}`,
                        }}
                    >
                        {review?.length ? (
                            <span className="flex flex-row items-center gap-2 text-primary-600">
                                <Edit2
                                    size="1.25rem"
                                    className="text-primary-600"
                                />
                                <span className="hidden lg:flex">
                                    {t('review-edit')}
                                </span>
                            </span>
                        ) : (
                            <span className="flex flex-row items-center gap-2 text-primary-600">
                                <Message
                                    size="1.25rem"
                                    className="text-primary-600"
                                />
                                <span className="hidden lg:flex">
                                    {t('writeAReview')}
                                </span>
                            </span>
                        )}
                    </ButtonModal>
                </div>
            )}
        </>
    )
}

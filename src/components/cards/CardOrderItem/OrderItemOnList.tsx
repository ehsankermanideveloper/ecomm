'use client'
import ButtonModal from '@/components/buttons/modal'
import ShowItemProperties from '@/components/checkout/cart/components/ShowItemProperties'
import { cardOrderContext } from '@/app/[locale]/dashboard/order/_components/shared/OrderDetailsList'
import FieldsList, { FieldsType } from '@/components/FieldsList'
import ShowKeyValue from '@/components/FieldsList/ShowKeyValue'
import { CheckBox } from '@/components/form'
import Image from '@/components/image'
import ReviewCount from '@/components/product/reviewCount'
import ShowPrice from '@/components/showPrice'
import { OrderItems, ResultOrder } from '@/queries/order/type'
import { Edit2, Message } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import {Link} from '@/navigation'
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
    link
}: OrderItems) {
    const t = useTranslations()
    const { slug, code } = useParams()
    const ctx = useContext(cardOrderContext)
    const repurchase = ctx?.repurchase
    const returnList = ctx?.returnList
    const setReturnList = ctx?.setReturnList
    const review = productInstance?.reviews

    const [checked, setChecked] = useState(false)
    const imageSrc = productInstance?.gallery?.[0]?.file?.link ?? ''
    const orderImage = (
         <Image
                   loading="lazy"
            src={imageSrc}
            alt={productInstance?.title ?? ''}
            width={200}
            height={200}
            className="h-28 w-28 rounded-2xl bg-[#f2f2f2] lg:h-52 lg:w-52"
        />
    )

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
            <div className="flex flex-col items-center gap-3 border-b border-grayscale-200 last:border-b-0 lg:border-b-0">
                {repurchase && (
                    <CheckBox
                        onChange={(e) => handleCheckbox(e)}
                        checked={checked}
                        setChecked={setChecked}
                    />
                )}
                <div className="flex w-full flex-col items-start justify-start gap-2 lg:flex-row lg:gap-4">
                    {link ? (
                        // @ts-ignore
                        <Link href={link}>{orderImage}</Link>
                    ) : (
                        orderImage
                    )}
                    <div className="w-full flex flex-col justify-center gap-3">
                        <p className="w-full text-xs font-semibold lg:text-base">
                            {productInstance?.title}
                        </p>

                        <ShowKeyValue
                            title={t('store') + ':'}
                            value={
                                <span className="text-sm text-warning-600">
                                    {store?.name}
                                </span>
                            }
                        />

                        <ShowItemProperties
                            fieldsValue={productInstance?.fieldsValue}
                        />

                        <div className="flex text-lg font-bold text-black">
                            <ShowKeyValue
                                title={t('quantity') + ':'}
                                value={qty}
                            />
                        </div>
                    </div>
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
                        className={`ms-auto flex items-center gap-2.5 rounded-xl border bg-white px-5 py-2.5 font-semibold text-primary-600 ${review?.length ? 'border-[#FDF4F3] bg-[#FDF4F3] text-[#AA332B]' : 'border-[#2024E2] bg-[#2024E2] text-white'}`}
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

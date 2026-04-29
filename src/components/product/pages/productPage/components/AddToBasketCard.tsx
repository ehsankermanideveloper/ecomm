import ButtonAddToCart from '@/components/buttons/addToCart'
import Divider from '@/components/divider'
import ShowKeyValue from '@/components/FieldsList/ShowKeyValue'
import ShowPrice from '@/components/showPrice'
import ShowRate from '@/components/showRate'
import useReviewRating from '@/hooks/useReviewRating'
import { cn } from '@/lib/utils'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import {
    ArrowLeft2,
    Profile2User,
    ShieldTick,
    Shop,
    TruckFast,
} from 'iconsax-react'
import { useTranslations } from 'next-intl'

type AddToBasketCardProps = {
    className?: string
    productSSR: GetProductBySlugResult
}

export default function AddToBasketCard({
    className,
    productSSR,
}: AddToBasketCardProps) {
    const t = useTranslations()
    const { selectedInstance: selectedInstanceCSR } = useProductData()
    const selectedInstance =
        selectedInstanceCSR ?? productSSR?.suggestedProductInstances?.[0]
    const dataReview = useReviewRating(selectedInstance?.slug)

    const selectedInstanceSSR = productSSR?.suggestedProductInstances?.filter(
        (item) => item?.id === selectedInstanceCSR?.id
    )?.[0]

    return (
        <div
            className={cn(
                'flex w-full flex-col justify-start gap-5 rounded-xl border border-grayscale-400 p-4',
                className
            )}
        >
            <ShowKeyValue
                className="w-full justify-between text-sm"
                title={
                    <span className="font-semibold text-grayscale-950">
                        {t('seller')}
                    </span>
                }
                value={
                    <span className="flex flex-row items-center justify-start gap-2 rounded-md bg-grayscale-100 p-1">
                        <Shop size={20} />
                        {selectedInstanceSSR?.store?.name}
                    </span>
                }
            />

            {dataReview?.result?.avg && (
                <ShowKeyValue
                    className="w-full justify-between text-sm text-grayscale-950"
                    title={
                        <span className="flex flex-row justify-start gap-1 text-grayscale-950">
                            {' '}
                            <span className="text-success-500">
                                {dataReview?.result?.avg}
                            </span>
                            {`(${dataReview?.result?.total} ${t('review')})`}
                        </span>
                    }
                    value={
                        <ShowRate
                            rate={dataReview?.result?.avg}
                            total={dataReview?.result?.total}
                        />
                    }
                />
            )}
            <Divider className="my-5" direction="horizontal" />
            <div className="flex flex-col justify-start gap-4">
                <ShowKeyValue
                    className="w-full justify-end text-sm"
                    title={''}
                    value={
                        <ShowPrice
                            price={selectedInstance?.formattedPrice}
                            className="text-lg font-semibold text-grayscale-950"
                        />
                    }
                />
                <ButtonAddToCart
                    showOutOfStuckText={
                        !(
                            productSSR?.suggestedProductInstances?.[0]?.amount >
                            0
                        )
                    }
                />
            </div>
            <Divider className="my-5" direction="horizontal" />

            <ShowKeyValue
                className="justify-between"
                title={
                    <span className="text-sm text-grayscale-950">
                        {t('shipping_method_and_cost')}
                    </span>
                }
                value={<ArrowLeft2 className="cursor-pointer" size={20} />}
            />
            <section className="flex flex-row justify-start gap-2 text-xs text-grayscale-700">
                <span className="flex flex-row items-center justify-center gap-2 rounded-2xl border border-grayscale-300 p-1 px-3">
                    <TruckFast size={18} />
                    قاصد اکسپرس
                </span>
                <span className="flex flex-row items-center justify-center gap-2 rounded-2xl border border-grayscale-300 p-1 px-2">
                    <Shop size={18} />
                    توسط فروشنده
                </span>
            </section>
            <Divider className="my-5" direction="horizontal" />
            <div className="flex flex-col justify-start gap-3">
                <section className="flex flex-row items-center justify-start gap-4 text-sm text-grayscale-700">
                    <ShieldTick className="" size={24} />
                    <span>{t('quality_and_authenticity_guarantee')}</span>
                    <span className="cursor-pointer items-center text-primary-600 underline">
                        {t('details')}
                    </span>
                </section>
                <section className="flex flex-row items-center justify-start gap-4 text-sm text-grayscale-700">
                    <Profile2User size={24} />
                    {t('free_shipping_plus_users')}
                </section>
            </div>
        </div>
    )
}

'use client'

import type { FC } from 'react'
import { useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'

import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import CustomerRatings from '../../customerRatings'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import ShowReviews from './ShowReviews'
import useReviewsWithDetails, {
    TReviewsWithDetail,
} from '@/queries/reviews/useReviewsWithDetails'
import CustomerImages from './CustomerImages'
import useCustomersImages from '@/queries/reviews/useCustomersImages'
import CustomerImagesMobile from './CustomerImagesMobile'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { openReviewsCount } from '@/const/product'

interface ProductReviewsProps {
    productInstanceSlug: string
    size?: number
    className?: string
}

const ProductReviews: FC<ProductReviewsProps> = ({
    productInstanceSlug,
    size,
    className,
}) => {
    const [sortValue, setSortValue] = useState<TReviewsWithDetail['sort']>(10)

    const t = useTranslations()

    const { data: reviewsData } = useReviewsWithDetails({
        slug: productInstanceSlug,
        sort: sortValue,
        size,
    })
    const { data: customersImagesData } =
        useCustomersImages(productInstanceSlug)

    const imagesList = useMemo(() => {
        return (customersImagesData?.result ?? [])
            .map((item) => item.files.map((file) => file))
            .flat()
    }, [customersImagesData])

    if (reviewsData?.result?.length === 0)
        return (
            <ContainerPrimary className={cn('', className)}>
                <CustomerRatings
                    productInstanceId={productInstanceSlug}
                    total={reviewsData?.pagination?.total || 0}
                />
            </ContainerPrimary>
        )

    if (reviewsData?.result?.length)
        return (
            <ContainerPrimary
                className={cn(
                    'flex flex-row items-start justify-start',
                    className
                )}
            >
                <ContainerProduct className="flex flex-col gap-6 px-0 lg:gap-8">
                    <CustomerRatings
                        productInstanceId={productInstanceSlug}
                        total={reviewsData?.pagination?.total || 0}
                    />
                    <Separator />

                    {imagesList.length > 0 && (
                        <>
                            <CustomerImagesMobile imagesList={imagesList} />
                            <CustomerImages imagesList={imagesList} />
                            <Separator />
                        </>
                    )}

                    <div className="flex items-center justify-between">
                        <span className="text-base font-semibold text-grayscale-950 lg:text-xl lg:font-bold">
                            {t('showing-reviews', {
                                from: 1,
                                to: Math.min(
                                    openReviewsCount,
                                    reviewsData?.pagination?.total || 0
                                ),
                                total: reviewsData?.pagination?.total || 0,
                            })}
                        </span>

                        <Select
                            value={sortValue?.toString()}
                            onValueChange={(value) =>
                                setSortValue(
                                    Number(value) as TReviewsWithDetail['sort']
                                )
                            }
                            dir="rtl"
                        >
                            <SelectTrigger className="w-[140px]">
                                <SelectValue placeholder="مرتب‌سازی" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="10">جدیدترین</SelectItem>
                                <SelectItem value="20">قدیمی‌ترین</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <ShowReviews reviews={reviewsData?.result} />
                </ContainerProduct>
            </ContainerPrimary>
        )
}

export default ProductReviews

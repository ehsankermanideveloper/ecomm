'use client'

import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import { useMemo, useState, useEffect } from 'react'

import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { openReviewsCount } from '@/const/product'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { cn } from '@/lib/utils'
import useCustomersImages from '@/queries/reviews/useCustomersImages'
import useReviewsWithDetails, {
    TReviewsWithDetail,
    TReviewsWithDetailResult,
} from '@/queries/reviews/useReviewsWithDetails'
import { Response } from '@/queries/types'
import CustomerRatings from '../../customerRatings'
import CustomerImages from './CustomerImages'
import CustomerImagesMobile from './CustomerImagesMobile'
import ShowReviews from './ShowReviews'
import useFilter, { FilterTypeEnum } from '@/queries/filters/useFilters'
import { FilterType } from '@/components/productList/filters/types'

interface ProductReviewsProps {
    productInstanceSlug: string
    size?: number
    className?: string
    productSSR?: GetProductBySlugResult
    reviewsSSR?: Response<TReviewsWithDetailResult[]>
}

const DEFAULT_SORT: TReviewsWithDetail['sort'] = 10

const ProductReviews: FC<ProductReviewsProps> = ({
    productInstanceSlug,
    size,
    className,
    productSSR,
    reviewsSSR,
}) => {
    const [sortValue, setSortValue] =
        useState<TReviewsWithDetail['sort']>(DEFAULT_SORT)
    const [showAllReviews, setShowAllReviews] = useState(false)

    const t = useTranslations()
    const reviewsTitleId = 'product-reviews-title'

    const { data: filters } = useFilter(FilterTypeEnum.REVIEW_LIST)

    useEffect(() => {
        setShowAllReviews(false)
    }, [sortValue])

    const { data: reviewsData, isLoading } = useReviewsWithDetails(
        {
            slug: productInstanceSlug,
            sort: sortValue,
            size,
        },
        sortValue === DEFAULT_SORT ? reviewsSSR : undefined
    )
    const { data: customersImagesData } =
        useCustomersImages(productInstanceSlug)

    const imagesList = useMemo(() => {
        return (customersImagesData?.result ?? [])
            .map((item) => item?.files?.map((file) => file))
            ?.flat()
    }, [customersImagesData])

    if (isLoading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <div className="h-20 w-20 animate-spin rounded-full border-t-4 border-blue-500"></div>
            </div>
        )
    }

    if (reviewsData?.result?.length === 0)
        return (
            <ContainerPrimary className={cn('', className)}>
                <section aria-labelledby={reviewsTitleId}>
                    <CustomerRatings
                        total={reviewsData?.pagination?.total || 0}
                        titleId={reviewsTitleId}
                    />
                </section>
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
                    <section
                        aria-labelledby={reviewsTitleId}
                        className="flex flex-col gap-6 lg:gap-8"
                    >
                        <CustomerRatings
                            total={reviewsData?.pagination?.total || 0}
                            titleId={reviewsTitleId}
                        />
                        <Separator />

                        {imagesList.length > 0 && (
                            <>
                                <CustomerImagesMobile
                                    productSSR={productSSR}
                                    imagesList={imagesList}
                                />
                                <CustomerImages
                                    productSSR={productSSR}
                                    imagesList={imagesList}
                                />
                                <Separator />
                            </>
                        )}

                        <div className="flex items-center justify-between">
                            <span className="text-base font-semibold text-grayscale-950 lg:text-xl lg:font-bold">
                                {t('showing-reviews', {
                                    from: 1,
                                    to: showAllReviews
                                        ? reviewsData?.result?.length || 0
                                        : Math.min(
                                              openReviewsCount,
                                              reviewsData?.result?.length || 0
                                          ),
                                    total: reviewsData?.pagination?.total || 0,
                                })}
                            </span>

                            <Select
                                value={sortValue?.toString()}
                                onValueChange={(value) =>
                                    setSortValue(
                                        Number(
                                            value
                                        ) as TReviewsWithDetail['sort']
                                    )
                                }
                                dir="rtl"
                            >
                                <SelectTrigger className="w-[140px]">
                                    <SelectValue placeholder="مرتب‌سازی" />
                                </SelectTrigger>
                                <SelectContent>
                                    {filters?.result?.sorts?.map((sort) => (
                                        <SelectItem
                                            key={sort.value}
                                            value={sort.value.toString()}
                                        >
                                            {sort.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <ShowReviews
                            key={sortValue}
                            reviews={reviewsData?.result}
                            showAllReviews={showAllReviews}
                            onShowAllReviewsChange={setShowAllReviews}
                        />
                    </section>
                </ContainerProduct>
            </ContainerPrimary>
        )
}

export default ProductReviews

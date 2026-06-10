import { FC, ReactNode } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'

import ShowPrice from '@/components/showPrice'
import { SuggestedInstanceProps } from '@/components/product/type'

interface IProps {
    productName?: string | ReactNode
    product?: Partial<SuggestedInstanceProps>
    showAffectPrice?: boolean
}

const ProductPreview: FC<IProps> = ({
    product,
    showAffectPrice,
    productName,
}) => {
    const t = useTranslations()

    return (
        <div className="flex gap-3 rounded-2xl border-grayscale-200 p-2 md:border">
            <Image
                loading="lazy"
                className="h-[120px] w-[120px] rounded-2xl"
                src={product?.gallery?.[0]?.file?.link ?? ''}
                alt={`${product?.name}  ${t('code')} ${product?.code}` || ''}
                width={120}
                height={120}
            />

            <div className="flex flex-col gap-1.5">
                <span className="line-clamp-3 font-yakanEnNum text-sm font-semibold text-grayscale-950">
                    {productName}
                </span>

                {/* <div className="flex items-center gap-2">
                    <span className="text-sm text-grayscale-600">
                        {t('store')}:
                    </span>
                    <span className="text-sm text-warning-600 underline">
                        {product?.store?.name}
                    </span>
                </div> */}

                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {product?.fieldsValue?.slice(0, 4)?.map(
                        ({ id, field, type, options }) =>
                            showAffectPrice && (
                                <li
                                    className="flex items-center gap-1 capitalize"
                                    key={id}
                                >
                                    <span className="text-sm font-normal text-grayscale-700">
                                        {field?.name}:
                                    </span>

                                    <span className="text-wrap text-sm font-normal text-grayscale-950">
                                        {(type === 'select' ||
                                            type === 'text' ||
                                            type === 'multi_select') &&
                                            options
                                                ?.map(
                                                    (item) =>
                                                        item?.name ??
                                                        item?.value
                                                )
                                                .join(', ')}
                                    </span>

                                    {type === 'color' &&
                                        options?.map((item) => (
                                            <div
                                                className="flex items-center gap-1"
                                                key={item?.name}
                                            >
                                                <div
                                                    className="size-4 rounded-full"
                                                    style={{
                                                        backgroundColor:
                                                            item?.value,
                                                    }}
                                                />
                                                <span className="text-sm text-gray-950">
                                                    {item?.name}
                                                </span>
                                            </div>
                                        ))}
                                </li>
                            )
                    )}
                </ul>

                {!!product?.productIdentifier && (
                    <div className="flex items-center">
                        <span className="text-sm text-grayscale-600">
                            {t('upc-id')}:
                        </span>
                        <span className="text-sm font-semibold text-grayscale-950">
                            {product?.productIdentifier}
                        </span>
                    </div>
                )}

                <ShowPrice
                    className="text-lg font-bold"
                    price={product?.formattedPrice}
                />
            </div>
        </div>
    )
}

export default ProductPreview

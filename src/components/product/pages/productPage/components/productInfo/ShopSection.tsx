import { FC } from 'react'
import { useTranslations } from 'next-intl'

import { SuggestedInstanceProps } from '@/components/product/type'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import { Link } from '@/navigation'
import useProductBaseInfo from '@/queries/product/useProductBaseInfo'

interface IProps {
    store: SuggestedInstanceProps['store']
    selectedInstanceId?: string
}

const ShopSection: FC<IProps> = ({ store, selectedInstanceId }) => {
    const t = useTranslations()
    const { store: storeClient } = useProductBaseInfo()

    return (
        <section className="flex flex-col gap-3">
            <span className="text-base font-semibold text-grayscale-700">
                {t('seller')}
            </span>

            <div className="flex items-center gap-4">
                <Image
                    loading="lazy"
                    className="size-[56px] md:size-[72px]"
                    src="/images/product/seller-default.png"
                    alt="shop"
                    width={72}
                    height={72}
                />

                <div className="flex flex-1 flex-col gap-3">
                    <Link
                        href={{
                            pathname: '/store/[storeSlug]',
                            params: { storeSlug: store?.slug },
                        }}
                        target="_blank"
                        className="text-md font-semibold md:text-xl"
                    >
                        {store?.name}
                    </Link>

                    <div className="flex items-center gap-2">
                        <span className="text-xs font-normal text-grayscale-700 md:text-base">
                            {store?.address?.city?.name}
                        </span>

                        {store?.storeActiveProducts > 0 && (
                            <>
                                <Separator
                                    orientation="vertical"
                                    className="h-5"
                                />

                                <span className="text-xs font-normal text-grayscale-700 md:text-base">
                                    <span className="font-semibold text-grayscale-950">
                                        {storeClient(selectedInstanceId)
                                            ?.storeActiveProducts ??
                                            store?.storeActiveProducts}{' '}
                                    </span>
                                    {t('active-products')}
                                </span>
                            </>
                        )}

                        {store?.storeSalesCount > 0 && (
                            <>
                                <Separator
                                    orientation="vertical"
                                    className="h-5"
                                />

                                <span className="text-xs font-normal text-grayscale-700 md:text-base">
                                    <span className="font-semibold text-grayscale-950">
                                        {store?.storeSalesCount}{' '}
                                    </span>
                                    {t('sold-products')}
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ShopSection

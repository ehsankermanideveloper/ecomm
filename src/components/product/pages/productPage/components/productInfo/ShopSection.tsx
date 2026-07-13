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

    const activeProducts =
        storeClient(selectedInstanceId)?.storeActiveProducts ??
        store?.storeActiveProducts ??
        0

    const activeProductsInstances =
        storeClient(selectedInstanceId)?.storeActiveProductsInstances ??
        store?.storeActiveProductsInstances ??
        0

    return (
        <section className="flex flex-col gap-3">
            <h2 className="text-base font-semibold text-grayscale-700">
                {t('seller')}
            </h2>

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

                        {activeProducts > 0 && (
                            <>
                                <Separator
                                    orientation="vertical"
                                    className="h-5"
                                />

                                <span className="text-xs font-normal text-grayscale-700 md:text-base">
                                    <span className="font-semibold text-grayscale-950">
                                        {activeProducts}
                                    </span>{' '}
                                    {t('active-products')}
                                    {activeProductsInstances > 0 &&
                                        t.rich('with-varieties', {
                                            count: () => (
                                                <span className="font-semibold text-grayscale-950">
                                                    {activeProductsInstances}
                                                </span>
                                            ),
                                        })}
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

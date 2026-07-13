import CustomImage from '@/components/image'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import { getTranslations } from 'next-intl/server'
import { IStoreAbout } from '../_api'
import PrintQRcodeButton from '@/components/PrintQRcodeButton'

interface IHeader {
    data?: IStoreAbout
}

export default async function Header({ data }: IHeader) {
    const t = await getTranslations()

    const {
        name,
        storeActiveProducts,
        storeSalesCount,
        address,
        storeLogoFile,
        storeActiveProductsInstances,
        slug,
    } = data!

    return (
        <div className="flex gap-4 rounded-2xl bg-grayscale-50 p-4 max-md:items-start md:p-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-full border-4 border-white shadow-xl max-md:w-[72px] md:size-24">
                <CustomImage
                    src={storeLogoFile?.link ?? ''}
                    alt=""
                    width={96}
                    height={96}
                    unoptimized
                    className="h-full w-full"
                />
            </div>
            <div className="flex flex-1 gap-4 max-md:flex-col lg:items-center lg:justify-between">
                <div className="space-y-3">
                    <h1 className="text-lg font-semibold text-grayscale-950 md:text-2xl">
                        {name ?? ''}
                    </h1>
                    <div className="flex flex-wrap gap-x-3 gap-y-2 text-xs text-grayscale-700 md:text-base">
                        <span>{address?.city?.name}</span>|
                        {/* <span>
                            <data className="font-semibold text-success-600">
                                99.6%
                            </data>{' '}
                            بازخورد مثبت
                        </span>
                        | */}
                        <span>
                            <data className="font-semibold text-grayscale-950">
                                {storeActiveProducts}
                            </data>{' '}
                            {t('active-products')}
                            {(storeActiveProductsInstances ?? 0) > 0 &&
                                t.rich('with-varieties', {
                                    count: () => (
                                        <data className="font-semibold text-grayscale-950">
                                            {storeActiveProductsInstances}
                                        </data>
                                    ),
                                })}
                        </span>
                        |
                        <span>
                            <data className="font-semibold text-grayscale-950">
                                {storeSalesCount}
                            </data>{' '}
                            {t('sold-products')}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-2 self-end">
                    <ModalShareLinkSocial
                        label={t('share')}
                        triggerClassName="max-w-max bg-translate"
                        description={t('share-store')}
                    />
                    <PrintQRcodeButton
                        storeName={name ?? ''}
                        slug={slug ?? ''}
                    />
                </div>
            </div>
        </div>
    )
}

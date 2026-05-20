import CustomImage from '@/components/image'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import { getTranslations } from 'next-intl/server'
import { IStoreAbout } from '../_api'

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
    } = data!

    return (
        <div className="flex gap-4 rounded-2xl bg-grayscale-50 p-4 md:p-6">
            <div className="relative size-[72px] overflow-hidden rounded-full border-4 border-white shadow-xl lg:size-24">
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

                <ModalShareLinkSocial
                    label={t('share')}
                    triggerClassName="max-w-max bg-translate"
                    description={t('share-store')}
                />
            </div>
        </div>
    )
}

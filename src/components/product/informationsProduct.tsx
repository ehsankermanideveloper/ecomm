'use client'
import { Link } from '@/navigation'
import { Profile2User, Share, ShieldTick } from 'iconsax-react'
import Banner from '../banner'
import Breadcrumb from '../breadcrumb'
import ButtonFavorite from '../button__favorite'
import ButtonModal from '../button__modal'
import FeatureColors from './featureColors'
import FeatureGroupSize from './featureGroupSize'
import FeatureInfoIsNotProduct from './featureInfo-isNotProduct'
import FeatureInfoIsProduct from './featureInfo-isProduct'
import FeatureProtection from './featureProtection'
import FeatureSize from './featureSize'
import ReviewCount from './reviewCount'

const breadcrumbData = [
    { title: 'Sub page', url: '/category/saving-3/kkkk' },
    { title: 'Sub page', url: '/product/saving-3/kkkk' },
]

const dataSize = {
    title: 'Clothing Size Group',
    guide: {
        name: 'size guide',
        url: '#',
    },
    data: [
        { name: 'XS', price: '', currecy: '', status: true },
        { name: 'S', price: '', currecy: '', status: false },
        { name: 'M', price: '', currecy: '', status: true },
        { name: 'L', price: '', currecy: '', status: false },
        { name: 'XL', price: '', currecy: '', status: false },
    ],
}

const dataGroupSize = {
    title: 'Clothing Size Group',
    guide: {
        name: 'size guide',
        url: '#',
    },
    data: [
        { name: 'Women', price: '36.00', currecy: '$', status: true },
        { name: `Women's plus`, price: '40.00', currecy: '$', status: false },
    ],
}

const dataColors = {
    title: 'Clothing Size Group',

    data: [
        { name: 'green', image: '', color: 'green', status: true },
        { name: 'red', image: '', color: 'red', status: false },
        { name: 'blue', image: '', color: 'blue', status: true },
    ],
}

type Props = {
    result?: any
    productInstanceId: string
}
export default function InformationsProduct({
    result,
    productInstanceId,
}: Props) {
    const product = result?.product
    const suggestedInstance = result?.suggestedInstance

    return (
        <div className="relative flex flex-1 flex-col gap-3">
            <div className="rounded-xl bg-bg-3 px-4 py-2">
                <Breadcrumb data={breadcrumbData} />
            </div>

            <div className="overflow-hidden rounded-xl bg-bg-3 py-3">
                <div className="relative flex flex-col gap-5 border-b-4 border-white p-4">
                    <ButtonFavorite
                        place="page"
                        className="end-4"
                        productId={product?.id}
                        productInstanceSlug={suggestedInstance?.slug}
                        productInstanceId={suggestedInstance?.id}
                    />

                    <ButtonModal
                        activeModal="share-social"
                        className="absolute end-4 top-16 z-10 flex aspect-square w-9 items-center justify-center rounded-full bg-white shadow-sm-light lg:w-12"
                    >
                        <Share className="aspect-square w-5 text-black lg:w-6" />
                    </ButtonModal>

                    <ReviewCount rate={4.9} number={109} />

                    <div className="flex flex-col gap-2">
                        <Link
                            href={suggestedInstance?.store?.slug ?? ''}
                            className="text-lg font-normal text-black underline underline-offset-4"
                        >
                            {suggestedInstance?.store.name}
                        </Link>

                        <h1 className="w-[26.875rem] text-2xl font-bold text-black">
                            {suggestedInstance?.title}
                        </h1>
                    </div>

                    {true ? (
                        <FeatureInfoIsProduct
                            productInstanceId={productInstanceId}
                            {...suggestedInstance}
                        />
                    ) : (
                        <FeatureInfoIsNotProduct />
                    )}
                </div>

                {false && <FeatureProtection />}

                <FeatureGroupSize {...dataGroupSize} />

                <FeatureSize {...dataSize} />

                <FeatureColors {...dataColors} />

                <div className="mt-5 flex items-center gap-2 px-4 text-lg text-black">
                    <Profile2User size="24" />
                    <span>
                        Members with Plus status get free online Shiping.
                    </span>
                </div>

                <div className="my-3 flex items-center gap-2 px-4 text-lg font-bold text-black">
                    <ShieldTick size="24" />
                    <span>Free 90-Day Returns</span>
                    <Link
                        href={`#`}
                        className="ms-4 font-normal underline underline-offset-2"
                    >
                        Details
                    </Link>
                </div>
            </div>

            <Banner
                image="/images/product/banner.png"
                url="#"
                title-content="Choose your style"
                className="h-auto"
                classImage="h-auto"
            />
        </div>
    )
}

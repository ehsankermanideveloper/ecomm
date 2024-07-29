import React from 'react'
import Favorite from '../button__favorite'
import ReviewCount from './reviewCount'
import { Link } from '@/navigation'
import FeatureInfoIsProduct from './featureInfo-isProduct'
import FeatureInfoIsNotProduct from './featureInfo-isNotProduct'
import { Share } from 'iconsax-react'
import ButtonModal from '../button__modal'

export default function FeatureInfo() {
    return (
        <div className="relative flex flex-col gap-5 border-b-4 border-white p-4">
            <Favorite className="end-4" />

            <ButtonModal
                activeModal="share-social"
                className="absolute end-4 top-16 z-10 flex aspect-square w-9 items-center justify-center rounded-full bg-white lg:w-12"
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
            >
                <Share className="aspect-square w-5 text-black lg:w-6" />
            </ButtonModal>

            <ReviewCount rate={4.9} number={109} />

            <div className="flex flex-col gap-2">
                <Link
                    href={'#'}
                    className="text-lg font-normal text-black underline underline-offset-4"
                >
                    Jessica Simpson
                </Link>

                <h1 className="w-[26.875rem] text-2xl font-bold text-black">
                    Jessica Simpson Women's and Women's Plus Open Back Maxi Cami
                    Dress
                </h1>
            </div>

            {true ? <FeatureInfoIsProduct /> : <FeatureInfoIsNotProduct />}
        </div>
    )
}

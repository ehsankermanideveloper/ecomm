'use client'
import { Link } from '@/navigation'
import ButtonAddToCart from '../button__addToCart'
import Price from './price'

type FeatureInfoIsProductProps = {
    productInstanceId: string
    price: any
    currency: string
}

export default function FeatureInfoIsProduct({
    productInstanceId,
    price,
    currency,
}: FeatureInfoIsProductProps) {
    return (
        <>
            <div className="w-[26.875rem]">
                <Price price={price} currency={currency ?? '$'} />

                <div className="mt-2 font-bold text-black">
                    As low as $27/mo <span className="font-normal">with</span>{' '}
                    e-comme+{' '}
                    <Link
                        href={'#'}
                        className="ms-3 text-black underline underline-offset-4"
                    >
                        Learn how
                    </Link>
                </div>
                <p className="text-base text-black">
                    Price when purchased Online !
                </p>
            </div>

            <ButtonAddToCart productInstanceId={productInstanceId}/>
        </>
    )
}

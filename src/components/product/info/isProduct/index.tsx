'use client'
import { Link } from '@/navigation'
import useProductData from '@/queries/product/useProductData'
import ButtonAddToCart from '@/components/buttons/addToCart'
import Price from '@/components/prices/price'

export default function FeatureInfoIsProduct() {
    const { seller, suggestedInstance } = useProductData()
    const price = seller?.price ?? suggestedInstance?.price
    const id = seller?.id ?? suggestedInstance?.id
    const currency = seller?.currency ?? suggestedInstance?.currency
    return (
        <>
            <div className="w-[26.875rem]">
                <Price price={String(price)} currency={currency ?? '$'} />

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

            <ButtonAddToCart productInstanceId={id} />
        </>
    )
}

'use client'
import { Link } from '@/navigation'
import useProductData from '@/queries/product/useProductData'
import ButtonAddToCart from '@/components/buttons/addToCart'
import Price from '@/components/prices/price'

export default function FeatureInfoIsProduct() {
    const { suggestedInstance } = useProductData()
    const price = suggestedInstance?.formattedPrice?.fixed?.value
    const id = suggestedInstance?.id
    const currency = suggestedInstance?.formattedPrice?.fixed?.currency?.symbol
    return (
        <>
            <div className="w-[26.875rem]">
                <Price
                    price={String(price)}
                    currency={currency ?? '$'}
                    className="text-[2rem]"
                />

                <div className="mt-2 hidden font-bold text-black">
                    As low as $27/mo <span className="font-normal">with</span>{' '}
                    e-comme+{' '}
                    <Link
                        href={'#'}
                        className="ms-3 text-black underline underline-offset-4"
                    >
                        Learn how
                    </Link>
                </div>
                <p className="mt-2 text-base text-black">
                    Price when purchased Online !
                </p>
            </div>

            <ButtonAddToCart productInstanceId={id} />
        </>
    )
}

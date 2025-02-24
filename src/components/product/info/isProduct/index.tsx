'use client'
import ButtonAddToCart from '@/components/buttons/addToCart'
import Price from '@/components/prices/price'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import { SuggestedInstanceProps } from '../../type'

type Props = {
    suggestedInstance?: SuggestedInstanceProps
}

export default function FeatureInfoIsProduct({ suggestedInstance }: Props) {
    const translateProduct = useTranslations('productPage')

    const price = suggestedInstance?.formattedPrice
    const id = suggestedInstance?.id
    return (
        <>
            <div className="w-[26.875rem]">
                <Price formattedPrice={price} className="text-[2rem]" />

                <div className="mt-2 hidden font-bold text-black">
                    As low as $27/mo <span className="font-normal">with</span>{' '}
                    e-comme+{' '}
                    <Link
                        // @ts-expect-error
                        href={'#'}
                        className="ms-3 text-black underline underline-offset-4"
                    >
                        Learn how
                    </Link>
                </div>
                <p className="mt-2 text-base text-black">
                    {translateProduct('purchased')}
                </p>
            </div>

            <ButtonAddToCart productInstanceId={id} />
        </>
    )
}

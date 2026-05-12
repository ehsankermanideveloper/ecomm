import { FormattedPrice } from '@/queries/types'
import Image from 'next/image'

type Props = {
    id: string
    title: string
    image: string
    discount?: number
    currency?: string
    shipping?: string
    price?: number
    formattedPrice?: FormattedPrice
    colors?: string[]
    rates?: number
    reviews?: number
    favorite?: boolean
    fromPrice?: number
    toPrice?: number
    locale: string | string[]
}

export default function Card({
    id,
    colors,
    currency,
    discount,
    image,
    price,
    shipping,
    title,
    favorite,
    fromPrice,
    rates,
    reviews,
    toPrice,
    locale,
}: Props) {
    return (
        <div className="relative h-[10.4375rem] w-[10.6875rem] overflow-hidden rounded-lg border border-[#CDCFD2]">
             <Image
                   loading="lazy"
                src={image}
                height={200}
                width={200}
                alt=""
                className="h-full w-full"
            />
        </div>
    )
}

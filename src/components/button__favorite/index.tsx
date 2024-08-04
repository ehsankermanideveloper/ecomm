'use client'
import { cn } from '@/lib/utils'
import postWishlists from '@/queries/wishlists/postWishlists'
import removeWishlist from '@/queries/wishlists/removeWishlists'
import { Heart } from 'iconsax-react'
import { ButtonHTMLAttributes, useState } from 'react'

type Props = {
    favorite?: boolean
    productId?: string
    productSlug?: string
    className?: string
} & ButtonHTMLAttributes<HTMLButtonElement>

export default function ButtonFavorite(props: Props) {
    const { favorite, productId, productSlug, className, ...rest } = props

    const [status, setStatus] = useState(favorite)

    const handle = async () => {
        if (status) {
            const res = await postWishlists('/items', {
                type: 'favorite',
                additionalValue: productSlug,
                productId,
            })

            if (res.success) setStatus(true)
        } else {
            const res = await removeWishlist(productId)
            if (res.success) setStatus(false)
        }
    }

    return (
        <button
            type="button"
            aria-label="favorite"
            className={cn(
                'absolute end-2 top-2 z-10 aspect-square w-[2.5em] lg:w-[3me]',
                className
            )}
            {...rest}
        >
            <div
                className="flex aspect-square w-full items-center justify-center rounded-full bg-white"
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
                onClick={handle}
            >
                <Heart
                    color={status ? '#F02D3A' : '#292D32'}
                    variant={status ? 'Bold' : 'Outline'}
                    className="aspect-square w-[1em] lg:w-[1.2em]"
                />
            </div>
        </button>
    )
}

'use client'
import ButtonBack from '@/components/buttons/back'
import ButtonFavorite from '@/components/buttons/favorite'
import ShoppingCartIcon from '@/components/ShoppingCartIcon.tsx'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import useProductData from '@/queries/product/useProductData'
import { More } from 'iconsax-react'

export default function HeaderProductMobile({
    className,
}: {
    className?: string
}) {
    const { suggestedInstance, product } = useProductData()
    return (
        <div className={cn('flex items-center px-4 py-3', className)}>
            <ButtonBack />

            <ButtonFavorite
                productInstanceId={suggestedInstance?.id}
                productInstanceSlug={suggestedInstance?.slug}
                productId={product?.id}
                place="page"
                className="static ms-auto w-12 text-[#797979]"
            />
            <Link href={'/cart'}>
                <button
                    className="relative ms-4 flex aspect-square w-12 items-center justify-center overflow-hidden rounded-full bg-white"
                    style={{
                        boxShadow: '0px 4px 24px 0px #0000001A',
                    }}
                >
                    <ShoppingCartIcon className="text-[#797979]" />
                </button>
            </Link>

            <button
                className="relative ms-4 flex aspect-square w-12 rotate-90 items-center justify-center overflow-hidden rounded-full bg-white"
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
            >
                <More variant="Outline" size="1.5rem" />
            </button>
        </div>
    )
}

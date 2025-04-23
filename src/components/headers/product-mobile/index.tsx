'use client'
import ButtonBack from '@/components/buttons/back'
import ButtonFavorite from '@/components/buttons/favorite'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import ShoppingCartIcon from '@/components/ShoppingCartIcon.tsx'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import useProductData from '@/queries/product/useProductData'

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
                className="static ms-auto w-12 text-grayscale-900"
            />
            <Link href={'/cart'}>
                <button
                    className="relative ms-4 flex aspect-square w-12 items-center justify-center overflow-hidden rounded-full bg-white"
                    style={{
                        boxShadow: '0px 4px 24px 0px #0000001A',
                    }}
                >
                    <ShoppingCartIcon className="text-grayscale-900" />
                </button>
            </Link>
            <ModalShareLinkSocial className="static ms-4 w-12 text-grayscale-900" />

            {/* <button
                className="relative ms-4 flex aspect-square w-12 rotate-90 items-center justify-center overflow-hidden rounded-full bg-white"
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
            >
                <More variant="Outline" size="1.5rem" />
            </button> */}
        </div>
    )
}

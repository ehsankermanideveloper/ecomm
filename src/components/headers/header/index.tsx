'use client'
import { MegaMenu } from '@/components/megaMenu'
import MobileFeaturedCategories from '@/components/MobileMenu/MobileFeaturedCategories'
import MobileMenu from '@/components/MobileMenu/MobileMenu/MobileMenu'
import SearchInput from '@/components/SearchInput'
import WishlistIcon from '@/components/wishListIcon/wishlistIcon'
import CartIcon from '@/components/cartIcon/CartIcon'
import { cn } from '@/lib/utils'
import { Link, usePathname } from '@/navigation'
import { useRouter } from 'next/navigation'
import { ArrowRight, More } from 'iconsax-react'
import type { FC } from 'react'
import HeadUp from './HeadUp'

interface indexProps {
    mobile?: boolean
    lg?: boolean
    mobileMenu?: boolean
}

const Header: FC<indexProps> = ({
    mobile = false,
    lg = false,
    mobileMenu = false,
}) => {
    const pathname = usePathname()
    const router = useRouter()

    if (pathname.includes('/landing/seller')) {
        return
    }
    return (
        <>
            {lg && (
                <>
                    <HeadUp className="sticky top-0 z-50 w-full border-b border-grayscale-100 bg-white py-4" />
                    <MegaMenu />
                </>
            )}

            <div
                className={cn(
                    'sticky top-0 z-50 hidden w-full flex-col gap-2 bg-white py-2',
                    mobile && 'flex lg:hidden'
                    // mobileMenu && 'pt-20'
                )}
            >
                {mobileMenu && <MobileMenu />}
                {pathname.startsWith('/product/') ? (
                    <div className="flex w-full items-center justify-between px-4 py-3">
                        <button onClick={() => router.back()}>
                            <ArrowRight size="24" />
                        </button>
                        <div className="flex items-center gap-6">
                            <Link
                                href={'/cart' as any}
                                className="flex items-center justify-center"
                            >
                                <CartIcon />
                            </Link>

                            <Link
                                href={'/dashboard/myList' as any}
                                className="flex items-center justify-center"
                            >
                                <WishlistIcon />
                            </Link>

                            <button>
                                <More size="24" className="rotate-90" />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex w-full items-stretch">
                        <SearchInput />
                        <Link
                            href={'/dashboard/myList' as any}
                            className="me-4 flex items-center justify-center rounded-lg border p-1.5"
                        >
                            <WishlistIcon />
                        </Link>
                    </div>
                )}
            </div>

            {mobileMenu && (
                <div className="lg:hidden">
                    <MobileFeaturedCategories />
                </div>
            )}
        </>
    )
}
export default Header

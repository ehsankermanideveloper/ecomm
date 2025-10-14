'use client'
import { MegaMenu } from '@/components/megaMenu'
import MobileFeaturedCategories from '@/components/MobileMenu/MobileFeaturedCategories'
import MobileMenu from '@/components/MobileMenu/MobileMenu/MobileMenu'
import SearchInput from '@/components/SearchInput'
import WishlistIcon from '@/components/wishListIcon/wishlistIcon'
import { cn } from '@/lib/utils'
import { Link, usePathname } from '@/navigation'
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

    if (pathname.includes('/landing/seller')) {
        return
    }
    return (
        <>
            {lg && (
                <
                >
                    <HeadUp className="py-4 sticky top-0 bg-white z-50 border-b border-grayscale-100 w-full " />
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
                <div className="flex w-full items-stretch">
                    <SearchInput />
                    <Link
                        href={'/dashboard/myList' as any}
                        className="me-4 flex items-center justify-center rounded-lg border p-1.5"
                    >
                        <WishlistIcon />
                    </Link>
                </div>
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

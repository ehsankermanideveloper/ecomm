'use client'
import { MegaMenu } from '@/components/megaMenu'
import MobileFeaturedCategories from '@/components/MobileMenu/MobileFeaturedCategories'
import MobileMenu from '@/components/MobileMenu/MobileMenu/MobileMenu'
import SearchInput from '@/components/SearchInput'
import { cn } from '@/lib/utils'
import type { FC } from 'react'
import HeadUp from './HeadUp'
import WishlistIcon from '@/components/wishListIcon/wishlistIcon'
import useFavorites from '@/queries/wishlists/useFavorites'
import { Link } from '@/navigation'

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
    const { data } = useFavorites()
    return (
        <>
            {lg && (
                <div
                    className={cn(
                        'hidden w-full flex-col bg-white',
                        lg && 'lg:flex'
                    )}
                >
                    <HeadUp />
                    <MegaMenu />
                </div>
            )}

            <div
                className={cn(
                    'sticky top-0 z-50 hidden w-full flex-col gap-2 bg-white py-2',
                    mobile && 'flex lg:hidden'
                    // mobileMenu && 'pt-20'
                )}
            >
                {mobileMenu && <MobileMenu />}
                <div className="flex w-full items-stretch gap-3 px-4">
                    <SearchInput />
                    <Link
                        href={'/dashboard/myList' as any}
                        className="flex items-center justify-center rounded-lg border p-1.5"
                    >
                        <WishlistIcon count={data?.result?.length as number} />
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

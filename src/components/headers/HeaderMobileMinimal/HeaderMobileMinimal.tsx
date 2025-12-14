'use client'
import Logo from '@/components/logo/logo'
import SearchButtonMobile from '@/components/mobileLayout/SearchButtonMobile'
import HamburgerMenu from '@/components/MobileMenu/HamburgerMenu'
import WishlistIcon from '@/components/wishListIcon/wishlistIcon'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import type { FC } from 'react'

interface HeaderMobileMinimalProps {
    className?: string
}

const HeaderMobileMinimal: FC<HeaderMobileMinimalProps> = ({ className }) => {
    const { isDesktop } = useResponsive()
    if (isDesktop) return null
    return (
        <div
            className={cn(
                'fixed left-0 right-0 top-0 z-50 mx-auto flex flex-row items-center justify-between bg-white px-4 py-2 shadow-xs',
                className
            )}
        >
            <Logo className="h-10 w-32" type="primary" />
            <section className="flex flex-row items-center justify-start gap-4">
                <SearchButtonMobile
                    url="/search"
                    className="h-8 w-8 bg-transparent p-0 shadow-none"
                />

                <Link
                    href={'/dashboard/myList' as any}
                    className="flex items-center justify-center"
                >
                    <WishlistIcon />
                </Link>
                <HamburgerMenu />
            </section>
        </div>
    )
}
export default HeaderMobileMinimal

import Logo from '@/components/logo/logo'
import SearchButtonMobile from '@/components/mobileLayout/SearchButtonMobile'
import WishlistIcon from '@/components/wishListIcon/wishlistIcon'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { HambergerMenu } from 'iconsax-react'
import dynamic from 'next/dynamic'
import type { FC } from 'react'

interface HeaderMobileMinimalProps {
    className?: string
}

const HeaderMobileMinimal: FC<HeaderMobileMinimalProps> = ({ className }) => {
    const HamburgerMenu = dynamic(
        () => import('@/components/MobileMenu/HamburgerMenu'),
        {
            ssr: false,
            loading: () => (
                <button
                    className={cn(
                        'flex h-10 w-10 flex-row items-center justify-center rounded-full bg-white shadow-sm'
                    )}
                    title="Toggle menu"
                >
                    <HambergerMenu className="h-6 w-6 text-gray-950" />
                </button>
            ),
        }
    )

    return (
        <div
            className={cn(
                'fixed left-0 right-0 top-0 z-50 mx-auto flex flex-row items-center justify-between bg-white px-4 py-2 shadow-xs lg:hidden',
                className
            )}
        >
            <Logo className="h-9 w-auto lg:h-12" type="primary" />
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

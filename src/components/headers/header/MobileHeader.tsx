'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Link, usePathname } from '@/navigation'
import CartIcon from '@/components/cartIcon/CartIcon'
import WishlistIcon from '@/components/wishListIcon/wishlistIcon'
import MobileMenu from '@/components/MobileMenu/MobileMenu/MobileMenu'
import MobileFeaturedCategories from '@/components/MobileMenu/MobileFeaturedCategories'
import SearchInput from '@/components/SearchInput'
import Modal2 from '@/components/modals/modal2'
import { ArrowRight, More } from 'iconsax-react'

export default function MobileHeader({ pathname }: { pathname: string }) {
    const router = useRouter()
    const [open, setOpen] = useState(false)

    const mobileMenuNotShowPages = ['dashboard', 'cart', 'checkout']
    const canShowMobileMenu = !mobileMenuNotShowPages.some((item) =>
        pathname.includes(item)
    )

    if (!canShowMobileMenu) return null

    return (
        <div className="lg:hidden">
            <div className="sticky top-0 z-50 flex flex-col bg-white py-2 lg:hidden">
                <MobileMenu />

                {pathname.startsWith('/product/') ? (
                    <div className="flex items-center justify-between px-4 py-3">
                        <button onClick={() => router.back()}>
                            <ArrowRight size="24" />
                        </button>

                        <div className="flex gap-6">
                            <Link href="/cart">
                                <CartIcon />
                            </Link>
                            <Link
                                //@ts-ignore
                                href="/dashboard/myList"
                            >
                                <WishlistIcon />
                            </Link>
                            <button onClick={() => setOpen(true)}>
                                <More size="24" className="rotate-90" />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="my-1 flex flex-row items-center justify-center">
                        <SearchInput />
                        <Link
                            //@ts-ignore
                            href="/dashboard/myList"
                            className="me-4 p-1.5"
                        >
                            <WishlistIcon />
                        </Link>
                    </div>
                )}
            </div>

            <MobileFeaturedCategories />
        </div>
    )
}

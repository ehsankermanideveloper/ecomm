'use client'
import { MegaMenu } from '@/components/megaMenu'
import MobileFeaturedCategories from '@/components/MobileMenu/MobileFeaturedCategories'
import MobileMenu from '@/components/MobileMenu/MobileMenu/MobileMenu'
import SearchInput from '@/components/SearchInput'
import { cn } from '@/lib/utils'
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
    return (
        <>
            <div
                className={cn(
                    'hidden w-full flex-col bg-white',
                    lg && 'lg:flex'
                )}
            >
                <HeadUp />
                <MegaMenu />
            </div>
            <div
                className={cn(
                    'sticky top-0 z-50 hidden w-full flex-col gap-4 bg-white py-4',
                    mobile && 'flex lg:hidden'
                    // mobileMenu && 'pt-20'
                )}
            >
                {/* {mobileMenu && <MobileMenu className="fixed top-0 left-0 right-0" />} */}
                {mobileMenu && <MobileMenu />}
                <div className="w-full px-4 pt-2">
                    <SearchInput className="m-auto" />
                </div>
                {mobileMenu && <MobileFeaturedCategories />}
            </div>
        </>
    )
}
export default Header

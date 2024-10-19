'use client'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'
import type { FC } from 'react'
import HeadUp from './HeadUp'
import { MegaMenu } from '@/components/megaMenu'
import SearchInput from '@/components/SearchInput'
import MobileFeaturedCategories from '@/components/MobileMenu/MobileFeaturedCategories'
import React from 'react'
import MobileMenu from '@/components/MobileMenu/MobileMenu/MobileMenu'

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
                    'hidden w-full flex-col gap-4 bg-white py-4',
                    mobile && 'flex lg:hidden'
                )}
            >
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

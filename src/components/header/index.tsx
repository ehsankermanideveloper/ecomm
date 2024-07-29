'use client'
import { usePathname } from 'next/navigation'
import type { FC } from 'react'
import MobileMenu from '../MobileMenu'
import SearchInput from '../SearchInput'
import { MegaMenu } from '../megaMenu'
import HeadUp from './HeadUp'
import { cn } from '@/lib/utils'
import StoreProvider from '@/app/StorProvider'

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
    const path = usePathname()

    return (
        <>
            <StoreProvider>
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
                    <div className="w-full px-4 pt-2">
                        <SearchInput className="m-auto" />
                    </div>
                    {mobileMenu && <MobileMenu />}
                </div>
            </StoreProvider>
        </>
    )
}
export default Header

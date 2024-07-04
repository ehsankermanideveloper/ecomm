'use client'
import { usePathname } from 'next/navigation'
import type { FC } from 'react'
import MobileMenu from '../MobileMenu'
import SearchInput from '../SearchInput'
import { MegaMenu } from '../megaMenu'
import HeadUp from './HeadUp'

interface indexProps {}

const Header: FC<indexProps> = ({}) => {
    const path = usePathname()

    return (
        <>
            <div className="hidden w-full flex-col lg:flex">
                <HeadUp />
                <MegaMenu />
            </div>
            <div className="flex w-full flex-col gap-4 py-4 lg:hidden">
                <div className="w-full px-4 pt-2">
                    <SearchInput className="m-auto" />
                </div>
                {path.split('/').length <= 2 && <MobileMenu />}
            </div>
        </>
    )
}
export default Header

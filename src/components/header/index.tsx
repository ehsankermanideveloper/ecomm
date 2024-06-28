import type { FC } from 'react'
import { MegaMenu } from '../megaMenu'
import HeadUp from './HeadUp'
import MobileMenu from '../MobileMenu'

interface indexProps {}

const Header: FC<indexProps> = ({}) => {
    return (
        <>
            <div className="hidden w-full flex-col lg:flex">
                <HeadUp />
                <MegaMenu />
            </div>
            <div className="flex w-full flex-col lg:hidden">
                <MobileMenu />
            </div>
        </>
    )
}
export default Header

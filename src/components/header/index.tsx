import type { FC } from 'react'
import { MegaMenu } from '../megaMenu'
import HeadUp from './HeadUp'

interface indexProps {}

const Header: FC<indexProps> = ({}) => {
    return (
        <div className="flex w-full flex-col">
            <HeadUp />
            <MegaMenu />
        </div>
    )
}
export default Header

import type { FC } from 'react'
import { MegaMenu } from '../megaMenu'

interface indexProps {}

const Header: FC<indexProps> = ({}) => {
    return (
        <div className="w-full">
            <MegaMenu />
        </div>
    )
}
export default Header

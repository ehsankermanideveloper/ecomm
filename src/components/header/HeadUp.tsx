import type { FC } from 'react'
import LogoWithText from '../logo/logoWithText'
import UserInfo from './UserInfo'
import SearchInput from '../SearchInput'

interface HeadUpProps {}

const HeadUp: FC<HeadUpProps> = ({}) => {
    return (
        <div className="m-auto flex max-w-[1440px] gap-2 flex-row w-full justify-between py-8">
            <LogoWithText />
            <SearchInput/>
            <UserInfo/>
        </div>
    )
}
export default HeadUp

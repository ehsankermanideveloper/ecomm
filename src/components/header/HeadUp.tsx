import type { FC } from 'react'
import LogoWithText from '../logo/logoWithText'
import UserInfo from './UserInfo'

interface HeadUpProps {}

const HeadUp: FC<HeadUpProps> = ({}) => {
    return (
        <div className="m-auto flex max-w-[1320px] flex-row w-full justify-between py-8">
            <LogoWithText />
            <UserInfo/>
        </div>
    )
}
export default HeadUp

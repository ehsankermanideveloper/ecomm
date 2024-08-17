import type { FC } from 'react'
import UserInfo from './UserInfo'
import LogoWithText from '@/components/logo/logoWithText'
import SearchInput from '@/components/SearchInput'

interface HeadUpProps {}

const HeadUp: FC<HeadUpProps> = ({}) => {
    return (
        <div className="m-auto flex w-full max-w-[1440px] flex-row justify-between gap-2 py-8">
            <LogoWithText />
            <SearchInput />
            <UserInfo />
        </div>
    )
}
export default HeadUp

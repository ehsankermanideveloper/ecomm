import type { FC } from 'react'
import UserInfo from './UserInfo'
import LogoWithText from '@/components/logo/logoWithText'
import SearchInput from '@/components/SearchInput'
import ContainerPrimary from '@/components/containers/primary'

interface HeadUpProps {}

const HeadUp: FC<HeadUpProps> = ({}) => {
    return (
        <ContainerPrimary className="flex justify-between gap-2 pt-6 pb-4">
            <LogoWithText />
            <SearchInput />
            <UserInfo />
        </ContainerPrimary>
    )
}
export default HeadUp

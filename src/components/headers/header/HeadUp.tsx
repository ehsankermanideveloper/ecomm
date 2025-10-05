import type { FC } from 'react'
import UserInfo from './UserInfo'
import LogoWithText from '@/components/logo/logoWithText'
import SearchInput from '@/components/SearchInput'
import ContainerPrimary from '@/components/containers/primary'

interface HeadUpProps {}

const HeadUp: FC<HeadUpProps> = ({}) => {
    return (
        <ContainerPrimary className="flex justify-between gap-2 pb-4 pt-6">
            <div className='flex flex-row justify-start gap-6 w-full max-w-[40rem]'>

            <LogoWithText />
            <SearchInput />
            </div>

            <UserInfo />
        </ContainerPrimary>
    )
}
export default HeadUp

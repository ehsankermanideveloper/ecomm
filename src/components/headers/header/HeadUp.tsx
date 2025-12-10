import ContainerPrimary from '@/components/containers/primary'
import LogoWithText from '@/components/logo/logoWithText'
import SearchInput from '@/components/SearchInput'
import { Suspense, type FC } from 'react'
import UserInfo from './UserInfo'

interface HeadUpProps {
    className?: string
}

const HeadUp: FC<HeadUpProps> = ({ className }) => {
    return (
        <div className={`bg-white ${className}`}>
            <ContainerPrimary className={`flex justify-between gap-2`}>
                <div className="flex w-full max-w-[40rem] flex-row justify-start gap-6">
                    <LogoWithText />
                    <Suspense>
                        <SearchInput />
                    </Suspense>
                </div>
                <Suspense>
                    <UserInfo />
                </Suspense>
            </ContainerPrimary>
        </div>
    )
}
export default HeadUp

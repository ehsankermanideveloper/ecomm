import ContainerPrimary from '@/components/containers/primary'
import LogoWithText from '@/components/logo/logoWithText'
import { SearchIcon } from '@/components/SearchInput/Content'
import { Skeleton } from '@/components/ui/skeleton'
import dynamic from 'next/dynamic'
import { type FC } from 'react'

interface HeadUpProps {
    className?: string
}

const HeadUp: FC<HeadUpProps> = ({ className }) => {
    const SearchInput = dynamic(() => import('@/components/SearchInput'), {
        ssr: false,
        loading: () => (
            <div className="my-auto flex h-10 w-full max-w-[33.3125rem] flex-row items-center justify-start gap-2 rounded-[0.5rem] bg-primary-50 px-3 py-2">
                <SearchIcon />
                <input className="h-10 w-full truncate bg-transparent placeholder:text-xs hover:bg-transparent focus:outline-none lg:placeholder:text-base" />
            </div>
        ),
    })
    const UserInfo = dynamic(() => import('./UserInfo'), {
        ssr: false,
        loading: () => (
            <Skeleton className="h-12 w-96 " />
        ),
    })

    return (
        <div className={`bg-white ${className}`}>
            <ContainerPrimary className={`flex justify-between gap-2`}>
                <div className="flex w-full max-w-[40rem] flex-row justify-start gap-6">
                    <LogoWithText />

                    <SearchInput />
                </div>

                <UserInfo />
            </ContainerPrimary>
        </div>
    )
}
export default HeadUp

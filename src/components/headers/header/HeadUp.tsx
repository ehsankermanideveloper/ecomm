import ContainerPrimary from '@/components/containers/primary'
import LogoWithText from '@/components/logo/logoWithText'
import { SearchIcon } from '@/components/SearchInput/Content'
import dynamic from 'next/dynamic'
import { type FC } from 'react'
import UserInfo from './UserInfo'
import { Locale } from '@/i18n/routing'

interface HeadUpProps {
    className?: string
    locale: Locale
}

const HeadUp: FC<HeadUpProps> = ({ className, locale }) => {
    const SearchInput = dynamic(() => import('@/components/SearchInput'), {
        ssr: false,
        loading: () => (
            <div className="my-auto flex h-10 w-full max-w-[33.3125rem] flex-row items-center justify-start gap-2 rounded-[0.5rem] bg-primary-50 px-3 py-2">
                <SearchIcon />
                <input className="h-10 w-full truncate bg-transparent placeholder:text-xs hover:bg-transparent focus:outline-none lg:placeholder:text-base" />
            </div>
        ),
    })

    return (
        <div className={`bg-white sticky top-0 z-50 w-full border-b py-4 ${className}`}>
            <ContainerPrimary className={`flex justify-between gap-2`}>
                <div className="flex w-full max-w-[40rem] flex-row justify-start gap-6">
                    <LogoWithText />

                    <SearchInput />
                </div>

                <UserInfo locale={locale} />
            </ContainerPrimary>
        </div>
    )
}
export default HeadUp

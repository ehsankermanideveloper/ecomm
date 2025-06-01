'use client'
import { useEffect, useRef, useState, type FC } from 'react'
import Content from './Content'
import { cn } from '@/lib/utils'
import { useParams, useRouter } from 'next/navigation'
import { useOnClickOutside } from 'usehooks-ts'
import { Add, ArrowLeft, ArrowLeft2, ArrowRight } from 'iconsax-react'
import { Button } from '../ui/button'
import { useTranslations } from 'next-intl'
import useResponsive from '@/lib/useResponsive'

interface indexProps {
    className?: string
}

const SearchInput: FC<indexProps> = ({ className }) => {
    const t = useTranslations()
    const { locale } = useParams()
    const containerRef = useRef(null)
    const { isDesktop } = useResponsive()

    const { push } = useRouter()
    const [openSuggestions, setOpenSuggestions] = useState<boolean>(false)
    const [selectTrendingSearch, setSelectTrendingSearch] = useState('')
    const [selectRecentSearch, setSelectRecentSearch] = useState('')

    const handleSetOpenSuggestions = (e: boolean) => {
        setSelectTrendingSearch('')
        setSelectRecentSearch('')
        setOpenSuggestions(e)
    }
    const handelSetSelectTrendingSearch = (e: string) => {
        setOpenSuggestions(false)
        setSelectTrendingSearch(e)
    }
    const handelSetSelectRecentSearch = (e: string) => {
        setOpenSuggestions(false)
        setSelectRecentSearch(e)
    }

    useEffect(() => {
        if (selectRecentSearch)
            push(`/${locale}/search?q=${selectRecentSearch}`)
        if (selectTrendingSearch)
            push(`/${locale}/search?q=${selectTrendingSearch}`)
    }, [selectRecentSearch, selectTrendingSearch])

    const handelRedirectToUrl = (url: string) => {
        push(`/${locale}/${url}`)
        setOpenSuggestions(false)
    }

    useOnClickOutside(containerRef, () => setOpenSuggestions(false))

    return (
        <div
            ref={containerRef}
            className={cn('w-full lg:m-auto lg:max-w-[30rem]', className)}
        >
            {isDesktop ? (
                <Content
                    setSelectRecentSearch={handelSetSelectRecentSearch}
                    setSelectTrendingSearch={handelSetSelectTrendingSearch}
                    className="flex"
                    openSuggestions={openSuggestions}
                    setOpenSuggestions={handleSetOpenSuggestions}
                    handelRedirectToUrl={handelRedirectToUrl}
                />
            ) : (
                <div
                    className={cn(
                        'px-4',
                        openSuggestions &&
                            'fixed bottom-0 left-0 right-0 top-0 z-[60] bg-white',
                        className
                    )}
                >
                    {openSuggestions && (
                        <section className="relative flex flex-row items-center justify-between py-3.5">
                            <button
                                type="button"
                                onClick={() => setOpenSuggestions(false)}
                            >
                                <ArrowRight
                                    className="relative text-grayscale-950"
                                    size={'1.5rem'}
                                />
                            </button>
                            <span className="rlt:translate-x-1/2 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-bold text-grayscale-700">
                                {t('search')}
                            </span>
                            <div />
                        </section>
                    )}
                    <Content
                        setSelectRecentSearch={handelSetSelectRecentSearch}
                        setSelectTrendingSearch={handelSetSelectTrendingSearch}
                        className="mx-auto max-w-full"
                        openSuggestions={openSuggestions}
                        handelRedirectToUrl={handelRedirectToUrl}
                        setOpenSuggestions={handleSetOpenSuggestions}
                    />
                </div>
            )}
        </div>
    )
}
export default SearchInput

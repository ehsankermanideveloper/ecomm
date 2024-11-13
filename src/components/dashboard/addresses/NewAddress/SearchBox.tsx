import Loading from '@/components/loading/Loading'
import { cn } from '@/lib/utils'
import useSearchMap from '@/queries/addresses/useSearchMap'
import searchMap, { SearchMapResult } from '@/queries/addresses/useSearchMap'
import { useQueryClient } from '@tanstack/react-query'
import { CloseCircle, Location, PenClose } from 'iconsax-react'
import { useEffect, useState, type FC } from 'react'
import { toast } from 'react-toastify'

interface SearchBoxProps {
    className?: string
    callbackLocation?: (item: SearchMapResult) => void
}

const SearchBox: FC<SearchBoxProps> = ({ className, callbackLocation }) => {
    const queryClient = useQueryClient()
    const [search, setSearch] = useState<string>('')
    const [result, setResult] = useState<SearchMapResult[] | undefined>([])
    const [isOpen, setIsOpen] = useState(false)
    const { data, isPending } = useSearchMap(search)
    const [error, setError] = useState<string | undefined>()

    useEffect(() => {
        if (data?.success) {
            setResult(data?.result)
            setIsOpen(true)
        } else {
            if (data?.snackbar?.message) {
                setError(data?.snackbar?.message)
                setIsOpen(true)
            }
        }
    }, [data])

    useEffect(() => {
        if (search === '') {
            setIsOpen(false)
        }
    }, [search])

    useEffect(() => {
        if (!isOpen) {
            queryClient.removeQueries({ queryKey: ['search map', { search }] })
        }
    }, [isOpen])

    return (
        <div
            className={cn(
                'relative my-auto flex h-12 w-full flex-row items-center justify-start gap-2 rounded-xl bg-white px-3 py-2',
                className
            )}
            style={{
                width: 'calc(100% - 3rem)',
            }}
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
            >
                <path
                    d="M18.75 18.75L15.4404 15.4464M15.4404 15.4464C16.5227 14.3656 17.1923 12.8716 17.1923 11.2212C17.1923 7.92338 14.5189 5.25 11.2212 5.25C7.92338 5.25 5.25 7.92338 5.25 11.2212C5.25 14.5189 7.92338 17.1923 11.2212 17.1923C12.8685 17.1923 14.36 16.5252 15.4404 15.4464Z"
                    stroke="#070707"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
            </svg>
            <input
                className="w-full bg-transparent placeholder:text-sm hover:bg-transparent focus:outline-none"
                placeholder="Search Any things at E-Comme online Store "
                value={search}
                onChange={(e) => {
                    setSearch(e.currentTarget.value)
                }}
            />
            {search !== '' && (
                <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="text-grayscale-950"
                >
                    <CloseCircle variant="Outline" size={16} />
                </button>
            )}
            <div
                className={`absolute end-0 start-0 top-full mt-2 rounded-xl bg-white ${isOpen ? 'visible p-5' : 'invisible'}`}
            >
                {isPending ? (
                    <Loading />
                ) : result?.length! > 0 ? (
                    result?.map((item, index) => (
                        <button
                            type="button"
                            className="flex w-full items-center gap-3 border-b border-grayscale-100 py-2.5 text-sm text-gray-950"
                            key={`location-${index}`}
                            onClick={() => {
                                callbackLocation?.(item)
                                setSearch(item?.address!)
                                setIsOpen(false)
                            }}
                        >
                            <Location size={20} /> {item?.address}
                        </button>
                    ))
                ) : (
                    <>{error}</>
                )}
            </div>
        </div>
    )
}
export default SearchBox

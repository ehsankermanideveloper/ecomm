import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { forwardRef, InputHTMLAttributes, ReactNode } from 'react'

export type SearchInputProps = {
    label?: string
    button?: ReactNode
    icon?: ReactNode
    error?: string
    className?: string
} & InputHTMLAttributes<HTMLInputElement>

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
    ({ icon, required, label, button, error, className, ...rest }, ref) => {
        const t = useTranslations()
        const Icon = () => (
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
        )

        return (
            <section
                className={cn(
                    'my-auto flex h-10 w-full flex-row items-center justify-start gap-2 rounded-md bg-grayscale-50 px-3 py-2',
                    className
                )}
            >
                <Icon />
                <input
                    className="h-10 w-full truncate bg-transparent placeholder:text-xs hover:bg-transparent focus:outline-none lg:placeholder:text-base"
                    placeholder={t(
                        'Search-Any-things-at-Chaharsough-online-Store'
                    )}
                />
                {/* {searchInput && (
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute end-3 top-5 z-10 -translate-y-1/2"
                    >
                        <Add size={24} className="rotate-45" />
                    </button>
                )} */}
            </section>
        )
    }
)

SearchInput.displayName = 'SearchInput'

export default SearchInput

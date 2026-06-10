import { cn } from '@/lib/utils'
import { SearchNormal1 } from 'iconsax-react'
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

        return (
            <section
                className={cn(
                    'my-auto flex h-10 w-full flex-row items-center justify-start gap-2 rounded-md bg-grayscale-50 px-3 py-2',
                    className
                )}
            >
                <SearchNormal1
                    size={20}
                    variant="Outline"
                    className="text-grayscale-950"
                />
                <input
                    ref={ref}
                    className="h-10 w-full truncate bg-transparent placeholder:text-xs hover:bg-transparent focus:outline-none lg:placeholder:text-base"
                    placeholder={t('search')}
                    {...rest}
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

import { cn } from '@/lib/utils'
import { SearchNormal } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'

interface SearchBoxProps {
    onChange?: (value: string) => void
    className?: string
}

const SearchBox: FC<SearchBoxProps> = ({ className, onChange = () => {} }) => {
    const [value, setValue] = useState('')
    const t = useTranslations()

    const handleClick = () => {
        if (value.length >= 2 && onChange) onChange(value)
    }

    useEffect(() => {
        const searchTimeout = setTimeout(() => {
            onChange(value)
        }, 600)
        return () => clearTimeout(searchTimeout)
    }, [value])

    return (
        <div className={cn('flex flex-row', className)}>
            <input
                className="w-full rounded-s-xl border border-gray-300 p-2 focus:outline-none"
                placeholder={t('address-search-placeholder')}
                onChange={(e) => setValue(e.target.value)}
            />
            <button
                className="rounded-e-lg border border-s-0 border-gray-300 px-2 text-grayscale-700"
                onClick={handleClick}
            >
                <SearchNormal />
            </button>
        </div>
    )
}
export default SearchBox

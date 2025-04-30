import { cn } from '@/lib/utils'
import { Link, useRouter } from '@/navigation'
import { SearchIcon } from 'lucide-react'
import type { FC } from 'react'

interface SearchButtonMobileProps {
    url: string
    className?: string
}

const SearchButtonMobile: FC<SearchButtonMobileProps> = ({
    url,
    className,
}) => {
    if (url)
        return (
            <Link
                // @ts-expect-error
                href={url}
                className={cn(
                    'flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm',
                    className
                )}
            >
                <SearchIcon className="text-2xl text-grayscale-950" />
            </Link>
        )
}

export default SearchButtonMobile

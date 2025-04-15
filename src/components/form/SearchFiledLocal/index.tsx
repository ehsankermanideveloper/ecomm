import { cn } from '@/lib/utils'
import { SearchNormal1 } from 'iconsax-react'
import { useEffect, useState, type FC } from 'react'
import { Input } from '../../ui/input'

interface SearchFiledProps {
    onChange?: (value: string) => void
    className?: string
    placeholder: string
    isPending?: boolean
}

const SearchFiledLocal: FC<SearchFiledProps> = ({
    onChange,
    className,
    placeholder,
}) => {
    const [text, setText] = useState<string>('')

    useEffect(() => {
        const handler = setTimeout(() => {
            if (onChange) onChange(text)
        }, 500)

        return () => {
            clearTimeout(handler)
        }
    }, [text])

    return (
        <div
            className={cn(
                'relative flex w-full max-w-72 flex-row items-center justify-start gap-1 rounded-xl bg-grayscale-50',
                className
            )}
        >
            <SearchNormal1 size="1.3rem" className="absolute start-2" />
            <Input
                className="flex-1 border-none bg-transparent px-9 leading-none focus:outline-none focus-visible:ring-0"
                placeholder={placeholder}
                onChange={(e) => setText(e?.target?.value)}
                value={text}
            />
        </div>
    )
}
export default SearchFiledLocal

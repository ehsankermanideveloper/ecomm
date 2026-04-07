'use client'
import PopoverCustom from '@/components/popover'
import { Button } from '@/components/ui/button'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import useLocale from '@/hooks/useLocale'
import useResponsive from '@/lib/useResponsive'
import { SortOptionItem } from '@/queries/productList/getProductList'
import { Sort } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useState, type FC } from 'react'

interface SortByProps {
    sortOptions?: SortOptionItem[]
    value?: string
    onSelect?: (value: string) => void
}

const SortBy: FC<SortByProps> = ({ value, sortOptions, onSelect }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const { locale } = useLocale()
    const t = useTranslations()
    const { isDesktop } = useResponsive()

    if (isDesktop)
        return (
            <div className="flex flex-row items-center justify-start gap-2 lg:min-w-[20rem]">
                {isDesktop && (
                    <span className="inline text-sm font-medium text-black">
                        {t('sortBy')}:
                    </span>
                )}

                <Select
                    dir={locale?.direction}
                    value={String(value)}
                    onValueChange={onSelect}
                >
                    <SelectTrigger className="w-24 text-xs lg:w-[11.25rem]">
                        <SelectValue placeholder={t('sortBy')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {sortOptions?.map((item) => (
                                <SelectItem
                                    key={item?.id}
                                    value={String(item?.id)}
                                    onClick={(e) => e.preventDefault()}
                                >
                                    {item?.name}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        )

    return (
        <Popover open={isOpen} onOpenChange={(e) => setIsOpen(e)}>
            <PopoverTrigger
                className="flex flex-row items-center justify-center gap-2"
                asChild
            >
                <Button
                    variant="outline"
                    className="flex w-fit flex-row items-center justify-between gap-1"
                >
                    <Sort size="1.5rem" />
                    <span className="truncate text-start text-base font-medium">
                        {
                            sortOptions?.filter(
                                (item) => item?.id === value
                            )?.[0]?.name
                        }
                    </span>
                </Button>
            </PopoverTrigger>

            <PopoverContent className="overflow-hidden rounded-[0.5rem] p-0">
                <div className="flex flex-col justify-start gap-2 p-3">
                    {sortOptions?.map((item) => (
                        <span
                            key={item?.id}
                            className="py-1"
                            onClick={() => {
                                if (onSelect) onSelect(String(item?.id))
                                setIsOpen(false)
                            }}
                        >
                            {item?.name}
                        </span>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    )
}
export default SortBy

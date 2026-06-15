'use client'

import { Button } from '@/components/ui/button'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerFooter,
    DrawerTrigger,
} from '@/components/ui/drawer'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { Add } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { ReactNode } from 'react'

export interface MobileFilterLayoutProps {
    className?: string
    children: ReactNode
    icon?: ReactNode
    Arrow?: boolean
}

export function MobileFilterLayout({
    className,
    children,
    icon,
}: MobileFilterLayoutProps) {
    const t = useTranslations()
    const title = t('filters')
    const { filters: selectedFilters, numberOfFilters } = useFilterQuery()

    const { attributes, brands, cityIds } = selectedFilters

    const selectedNumber =
        attributes.length + brands?.length + cityIds.length || 0
    const selected = selectedNumber > 0

    const text = `${t('filters')} (${numberOfFilters})`

    return (
        <Drawer>
            <DrawerTrigger asChild className={cn(className)}>
                <Button
                    variant="outline"
                    className="flex w-fit flex-row items-center justify-between gap-1 bg-white px-2 py-1 font-normal"
                    style={
                        selected
                            ? { backgroundColor: '#0B0B0B', color: '#fff' }
                            : {}
                    }
                >
                    {icon && icon}
                    {text}
                </Button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] rounded-t-3xl">
                <div className="mx-auto h-full w-full max-w-lg overflow-y-auto px-4">
                    <div className="flex w-full flex-row items-center justify-between">
                        <span className="flex flex-row items-center justify-center gap-4 text-xl font-bold text-[#212121]">
                            {title}
                            {/* <button
                                className="cursor-pointer text-base font-medium text-error-500 underline"
                                onClick={clear}
                            >
                                {t('clear-all')}
                            </button> */}
                        </span>
                        <DrawerClose asChild>
                            <Add
                                size="2rem"
                                className="rotate-45 cursor-pointer"
                            />
                        </DrawerClose>
                    </div>
                    <div className="my-4 h-[0.0625rem] w-full bg-[#E0E0E0]" />
                    {children}

                    <DrawerFooter className="fixed bottom-0 left-0 right-0 w-full bg-white">
                        <DrawerClose asChild>
                            <Button className="w-full rounded-[0.75rem] bg-primary-600 text-white">
                                {t('view-results')}
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </div>
            </DrawerContent>
        </Drawer>
    )
}

'use client'

import { Button } from '@/components/ui/button'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerFooter,
    DrawerTrigger,
} from '@/components/ui/drawer'
import { Add, ArrowDown2, FilterSearch } from 'iconsax-react'
import FilterSidebar from '.'
import { FilterItem } from './types'
import { cn } from '@/lib/utils'

interface FilterSidebarProps {
    filters: FilterItem[]
    className?: string
}

export function MobileFilterLayout({ filters, className }: FilterSidebarProps) {
    return (
        <Drawer>
            <DrawerTrigger asChild className={cn(className)}>
                <Button variant="outline">
                    <FilterSearch />
                    Filters(2)
                    <ArrowDown2 />
                </Button>
            </DrawerTrigger>
            <DrawerContent>
                <div className="mx-auto w-full max-w-sm">
                    <div className="flex w-full flex-row items-center justify-between">
                        <span className="flex flex-row items-center justify-center gap-4 text-xl font-bold text-[#212121]">
                            Sort and Filters
                            <span className="cursor-pointer text-base font-medium text-[#DF5D54] underline">
                                Clear all
                            </span>
                        </span>
                        <DrawerClose asChild>
                            <Add
                                size={32}
                                className="rotate-45 cursor-pointer"
                            />
                        </DrawerClose>
                    </div>
                    <div className="my-4 h-[1px] w-full bg-[#E0E0E0]" />
                    <FilterSidebar filters={filters} />
                    <DrawerFooter>
                        <DrawerClose asChild>
                            <Button className="w-full rounded-[12px] bg-[#3570DB]">
                                View Results
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </div>
            </DrawerContent>
        </Drawer>
    )
}

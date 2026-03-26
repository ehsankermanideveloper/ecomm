'use client'

import { Button } from '@/components/ui/button'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerFooter,
    DrawerTrigger,
} from '@/components/ui/drawer'
import { cn } from '@/lib/utils'
import { Add, ArrowDown2 } from 'iconsax-react'
import { ReactNode } from 'react'

export interface MobileFilterLayoutProps {
    title: ReactNode
    className?: string
    children: ReactNode
    text: string
    icon?: ReactNode
    Arrow?: boolean
    selected?: boolean
    clear?: () => void
}

export function MobileFilterLayout({
    className,
    title,
    children,
    text,
    Arrow = false,
    icon,
    selected,
    clear,
}: MobileFilterLayoutProps) {
    return (
        <Drawer>
            <DrawerTrigger asChild className={cn(className)}>
                <Button
                    variant="outline"
                    className="flex w-fit flex-row items-center justify-between gap-1 rounded-[2rem] bg-[#DBE8FF] px-2 py-1 text-[0.75rem] font-normal"
                    style={
                        selected
                            ? { backgroundColor: '#3C44FF', color: '#fff' }
                            : {}
                    }
                >
                    {icon && icon}
                    {text}
                    {Arrow && <ArrowDown2 className="ms-2" />}
                </Button>
            </DrawerTrigger>
            <DrawerContent>
                <div className="mx-auto w-full max-w-lg px-4">
                    <div className="flex w-full flex-row items-center justify-between">
                        <span className="flex flex-row items-center justify-center gap-4 text-xl font-bold text-[#212121]">
                            {title}
                            <button
                                className="cursor-pointer text-base font-medium text-[#DF5D54] underline"
                                onClick={clear}
                            >
                                Clear all
                            </button>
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

                    <DrawerFooter>
                        <DrawerClose asChild>
                            <Button className="w-full rounded-[0.75rem] bg-primary-600 text-white">
                                View Results
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </div>
            </DrawerContent>
        </Drawer>
    )
}

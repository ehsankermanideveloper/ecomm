'use client'

import { cn } from '@/lib/utils'
import { More } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { Button } from './button'
import { Drawer, DrawerContent, DrawerTrigger } from './drawer'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import useResponsive from '@/lib/useResponsive'

interface MenuItem {
    label: string
    onClick?: () => void
    icon?: React.ReactNode
}

interface ResponsiveMenuProps {
    trigger?: React.ReactNode
    menuItems: MenuItem[]
    className?: string
    menuClassName?: string
}

// Function to hide handle bar
function hideHandleBar() {
    const handleBar = document.querySelector(
        'div[class*="w-[6.25rem]"]'
    ) as HTMLElement
    if (handleBar) {
        handleBar.style.display = 'none'
    }
}

export function ResponsiveMenu({
    trigger,
    menuItems,
    className,
    menuClassName,
}: ResponsiveMenuProps) {
    const [isOpen, setIsOpen] = useState(false)
    const { isDesktop } = useResponsive()
    const t = useTranslations()

    // Hide handle bar when drawer opens (portal rendering)
    useEffect(() => {
        if (isOpen) {
            const timeout = setTimeout(hideHandleBar, 100)
            return () => clearTimeout(timeout)
        }
    }, [isOpen])

    if (isDesktop) {
        return (
            <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="ghost"
                        size="sm"
                        className={cn(
                            'flex items-center gap-2 rounded-lg bg-grayscale-100 p-2 hover:bg-grayscale-50',
                            className
                        )}
                    >
                        {trigger || (
                            <More
                                size="18"
                                className="rotate-90 text-grayscale-900"
                            />
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent
                    className={cn(
                        'w-[240px] overflow-hidden rounded-lg p-0',
                        menuClassName
                    )}
                    align="end"
                >
                    <ul className="flex list-none flex-col bg-white">
                        {menuItems.map((item, index) => (
                            <li
                                key={index}
                                className="flex cursor-pointer items-center gap-2 p-3 text-sm text-grayscale-950 hover:bg-primary-50"
                                onClick={() => {
                                    item.onClick?.()
                                    setIsOpen(false)
                                }}
                            >
                                {/* Hide icons on desktop - only show labels */}
                                <span>{item.label}</span>
                            </li>
                        ))}
                    </ul>
                </PopoverContent>
            </Popover>
        )
    }

    return (
        <Drawer open={isOpen} onOpenChange={setIsOpen}>
            <DrawerTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                        'flex items-center gap-2 rounded-lg bg-grayscale-100 p-2 hover:bg-grayscale-50',
                        className
                    )}
                >
                    {trigger || (
                        <More
                            size="18"
                            className="rotate-90 text-grayscale-900"
                        />
                    )}
                </Button>
            </DrawerTrigger>
            <DrawerContent
                className={cn(
                    'max-h-[50vh] rounded-t-3xl px-4 pb-6',
                    menuClassName
                )}
            >
                <div className="mx-auto w-full max-w-lg">
                    {/* Header with title */}
                    <div className="mt-4 flex h-12 items-center justify-center border-b border-grayscale-100">
                        <span className="text-lg font-semibold text-grayscale-950">
                            {t('more-options')}
                        </span>
                    </div>

                    {/* Menu items */}
                    <ul className="mt-2 flex list-none flex-col bg-white">
                        {menuItems.map((item, index) => (
                            <li
                                key={index}
                                className="flex cursor-pointer items-center gap-3 border-b border-grayscale-100 p-4 text-base font-semibold text-grayscale-950 last:border-none hover:bg-primary-50"
                                onClick={() => {
                                    item.onClick?.()
                                    setIsOpen(false)
                                }}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </DrawerContent>
        </Drawer>
    )
}

export default ResponsiveMenu

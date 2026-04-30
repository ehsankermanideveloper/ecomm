'use client'

import { cn } from '@/lib/utils'
import { More } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { Button } from './button'
import { Drawer, DrawerContent, DrawerTrigger } from './drawer'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import useResponsive from '@/lib/useResponsive'

interface MenuItem {
    label: string
    onClick?: () => void
    icon?: React.ReactNode
    className?: string
    disabled?: boolean
}

interface ResponsiveMenuProps {
    trigger?: React.ReactNode
    menuItems: MenuItem[]
    className?: string
    menuClassName?: string
    showIconsOnDesktop?: boolean
}

export function ResponsiveMenu({
    trigger,
    menuItems,
    className,
    menuClassName,
    showIconsOnDesktop = true,
}: ResponsiveMenuProps) {
    const [isOpen, setIsOpen] = useState(false)
    const { isDesktop } = useResponsive()
    const t = useTranslations()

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
                                className={cn(
                                    'flex items-center gap-2 p-3 text-sm text-grayscale-950',
                                    item.disabled
                                        ? 'cursor-not-allowed opacity-50'
                                        : 'cursor-pointer hover:bg-primary-50',
                                    item.className
                                )}
                                onClick={() => {
                                    if (item.disabled) return
                                    item.onClick?.()
                                    setIsOpen(false)
                                }}
                            >
                                {showIconsOnDesktop ? null : item.icon}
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
                handleClassName="hidden"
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
                                className={cn(
                                    'flex items-center gap-3 border-b border-grayscale-100 p-4 text-base font-semibold text-grayscale-950 last:border-none',
                                    item.disabled
                                        ? 'cursor-not-allowed opacity-50'
                                        : 'cursor-pointer hover:bg-primary-50',
                                    item.className
                                )}
                                onClick={() => {
                                    if (item.disabled) return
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

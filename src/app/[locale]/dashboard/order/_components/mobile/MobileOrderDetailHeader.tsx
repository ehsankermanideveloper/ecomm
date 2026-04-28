'use client'

import ResponsiveMenu from '@/components/ui/responsive-menu'
import useDir from '@/hooks/useDir'
import { ArrowLeft, ArrowRight } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import React from 'react'

interface MobileOrderDetailHeaderProps {
    className?: string
    menuItems: {
        text: string
        onClick: () => void
        disabled?: boolean
        className?: string
        icon?: React.ComponentType<{
            size?: number | string
            className?: string
        }>
    }[]
}

/**
 * MobileOrderDetailHeader component - Mobile-specific header for order details page
 * Shows Arrow icon, title "Order Details", and a responsive menu button
 * Uses row layout with justify-between
 */
const MobileOrderDetailHeader = ({
    className = '',
    menuItems,
}: MobileOrderDetailHeaderProps) => {
    const router = useRouter()
    const t = useTranslations()
    const dir = useDir()
    /** RTL: back is visually to the right; LTR: back is to the left */

    const handleBack = () => {
        router.back()
    }

    return (
        <div
            className={`relative flex w-full items-center justify-between bg-white lg:hidden ${className}`}
        >
            {/* Left side: Arrow + Title */}
            <div className="flex w-full items-center justify-between gap-2">
                <button
                    type="button"
                    className="cursor-pointer"
                    onClick={handleBack}
                >
                    {dir === 'rtl' ? (
                        <ArrowRight size={24} className="text-gray-900" />
                    ) : (
                        <ArrowLeft size={24} className="text-gray-900" />
                    )}
                </button>
                <span className="text-lg font-bold text-grayscale-950">
                    {t('order-details')}
                </span>
                {/* Right side: Responsive Menu */}
                <ResponsiveMenu
                    menuItems={menuItems.map((item) => ({
                        label: item.text,
                        onClick: item.onClick,
                        disabled: item.disabled,
                        className: item.className,
                        icon: item.icon ? <item.icon size={24} /> : undefined,
                    }))}
                    className="flex items-center justify-center p-2"
                />
            </div>
        </div>
    )
}

export default MobileOrderDetailHeader

'use client'

import useLargeScreen from '@/hooks/useLargeScreen'
import { cn } from '@/lib/utils'
import { ProfileAdd } from 'iconsax-react'
import React from 'react'
import { type ButtonChangeModel } from './type'

export default function ButtonChangeModel({
    className,
    ...rest
}: ButtonChangeModel) {
    const largeScreen = useLargeScreen()
    return (
        <button
            type="button"
            className={cn(
                'flex h-8 w-[8.1875rem] items-center justify-center gap-1 rounded-lg bg-white text-xs font-semibold text-black',
                className
            )}
            style={{
                boxShadow: '0px 4px 24px 0px #0000001A',
            }}
            {...rest}
        >
            <ProfileAdd
                size={largeScreen ? '1.5rem' : '0.875rem'}
                variant="Bold"
            />
            <span>Change Model</span>
        </button>
    )
}

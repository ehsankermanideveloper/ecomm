'use client'

import useLargeScreen from '@/hooks/useLargeScreen'
import { cn } from '@/lib/utils'
import { I3DCubeScan, ProfileAdd } from 'iconsax-react'
import React from 'react'

type Props = {
    className?: string
}

export default function Button3dImage({ className }: Props) {
    const largeScreen = useLargeScreen()
    return (
        <button
            type="button"
            className={cn(
                'flex aspect-square w-12 items-center justify-center gap-1 rounded-full bg-white text-xs font-semibold text-black',
                className
            )}
            style={{
                boxShadow: '0px 4px 24px 0px #0000001A',
            }}
        >
            <I3DCubeScan size={largeScreen ? 24 : 18} variant="Outline" />
        </button>
    )
}

import { cn } from '@/lib/utils'
import React from 'react'
import Tick from '../icons/tick'
import useResponsive from '@/lib/useResponsive'

type StepIconProps = {
    active?: boolean
    finish?: boolean
    className?: string

}

export default function StepIcon({ active, finish, className }: StepIconProps) {
    const {isDesktop}=useResponsive()
    return (
        <div
            className={cn(
                'flex aspect-square w-10 items-center justify-center rounded-full border-2 border-grayscale-100 bg-white ring-4 ring-white',
                finish
                    ? 'border-primary-600 bg-primary-50'
                    : active
                      ? 'border-primary-600 bg-primary-50 ring-[#F4EBFF]'
                      : '',
                className
            )}
        >
            {finish ? (
                <Tick size={isDesktop?"1.2rem":"0.8rem"}  />
            ) : (
                <div
                    className={cn(
                        'inline-block aspect-square w-3 rounded-full',
                        active ? 'bg-primary-600' : 'bg-grayscale-100'
                    )}
                />
            )}
        </div>
    )
}

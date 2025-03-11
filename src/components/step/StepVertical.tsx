import React, { Dispatch, ReactNode, SetStateAction, useCallback } from 'react'
import StepIcon from './stepIcon'
import { cn } from '@/lib/utils'

type StepVerticalProps = {
    title: string | ReactNode
    subtitle: string | ReactNode
    active?: boolean
    onChangeActive?: () => void
    finish?: boolean
    component?: ReactNode
}

export default function StepVertical({
    title,
    subtitle,
    active,
    onChangeActive,
    finish,
    component,
}: StepVerticalProps) {
    return (
        <div
            className={cn(
                'relative min-h-24 border-s-2 py-1.5 ps-10',
                finish ? 'border-primary-600' : 'border-grayscale-100'
            )}
        >
            <button
                type="button"
                className="absolute start-0 top-0 -translate-x-1/2"
                onClick={onChangeActive}
            >
                <StepIcon active={active} finish={finish} />
            </button>
            <p
                className={
                    (cn('text-lg font-semibold'),
                    active ? 'text-primary-600' : 'text-grayscale-800')
                }
            >
                {title}
            </p>

            {active ? (
                component
            ) : (
                <p className="text-grayscale-800">{subtitle}</p>
            )}
        </div>
    )
}

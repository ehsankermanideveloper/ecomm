import { cn } from '@/lib/utils'
import { ReactNode } from 'react'
import StepIcon from './StepIcon'

type StepVerticalProps = {
    title: string | ReactNode
    subtitle: string | ReactNode
    active?: boolean
    onChangeActive?: () => void
    finish?: boolean
    component?: ReactNode
    className?: string
    disable?: boolean
}

export default function StepVertical({
    title,
    subtitle,
    active,
    onChangeActive,
    finish,
    component,
    className,
    disable,
}: StepVerticalProps) {
    return (
        <div
            className={cn(
                'relative flex min-h-20 flex-col border-s-2 py-1.5 ps-10',
                finish ? 'border-primary-600' : 'border-grayscale-100',
                active ? 'gap-5' : '',
                className
            )}
        >
            <button
                type="button"
                className="absolute start-0 top-0 -translate-x-1/2 rtl:translate-x-1/2"
                onClick={onChangeActive}
                disabled={!disable}
            >
                <StepIcon active={active} finish={finish} />
            </button>
            <div
                className={cn(
                    'text-lg font-semibold',
                    active ? 'font-bold text-primary-600' : 'text-grayscale-800'
                )}
            >
                {title}
            </div>

            <div
                className={cn(
                    'relative overflow-hidden',
                    active ? 'h-auto' : 'h-0'
                )}
            >
                {component}
            </div>
            {!active && <p className="text-grayscale-800">{subtitle}</p>}
        </div>
    )
}

import { cn } from '@/lib/utils'
import { forwardRef, ReactNode } from 'react'
import StepIcon from './StepIcon'

interface StepVerticalProps extends React.HTMLAttributes<HTMLDivElement> {
    titleStep: string | ReactNode
    subtitle?: string
    active: boolean
    onChangeActive?: () => void
    finish?: boolean
    component?: React.ReactNode
    className?: string
    disable?: boolean
}

const StepVertical = forwardRef<HTMLDivElement, StepVerticalProps>(
    (
        {
            titleStep,
            subtitle,
            active,
            onChangeActive,
            finish,
            component,
            className,
            disable,
            ...props
        },
        ref
    ) => {
        return (
            <div
                ref={ref}
                {...props}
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
                        active
                            ? 'font-bold text-primary-600'
                            : 'text-grayscale-800'
                    )}
                >
                    {titleStep}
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
)
export default StepVertical

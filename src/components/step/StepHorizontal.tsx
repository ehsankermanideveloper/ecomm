import { cn } from '@/lib/utils'
import { ReactNode } from 'react'
import StepIcon from './StepIcon'

type StepHorizontalProps = {
    title: string | ReactNode
    active?: boolean
    onChangeActive?: () => void
    finish?: boolean
    className?: string
    disable?: boolean
}

export default function StepHorizontal({
    title,
    active,
    onChangeActive,
    finish,
    className,
    disable,
}: StepHorizontalProps) {
    return (
        <div
            className={cn(
                'relative flex min-w-[25%] items-center border-t-2',
                finish ? 'border-primary-600' : 'border-grayscale-100',
                active ? 'gap-5' : '',
                className
            )}
        >
            <button
                type="button"
                className="absolute start-0 top-0 -translate-y-1/2 -translate-x-1/2 rtl:translate-x-1/2"
                onClick={onChangeActive}
                disabled={!disable}
            >
                <StepIcon active={active} finish={finish} />
            </button>

            <div
                className={
                    cn('text-lg font-semibold absolute top-6 start-0 z-50 -translate-x-1/2 rtl:translate-x-1/2',
                        active
                        ? 'font-bold text-primary-600'
                        : 'text-grayscale-800'
                    )
                }
            >
                {title}
            </div>

        </div>
    )
}

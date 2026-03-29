import { cn } from '@/lib/utils'
import React, { useEffect, useRef } from 'react'

export type OrderStepperType = {
    currentStep: number
    steps: {
        descriptions: string
        label: string
        isComplete: boolean
    }[]
}

interface StepperProps {
    data?: OrderStepperType | null
    className?: string
    direction?: 'horizontal' | 'vertical'
}

const OrderStepper: React.FC<StepperProps> = ({
    className,
    direction = 'horizontal',
    data,
}) => {
    const currentStep = data?.currentStep ?? 0
    const steps = data?.steps ?? []

    const stepRefs = useRef<(HTMLDivElement | null)[]>([])

    useEffect(() => {
        if (stepRefs.current[currentStep]) {
            stepRefs.current[currentStep]?.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            })
        }
    }, [currentStep])

    if (steps.length === 0) return null

    return (
        <div className="scrollbar-hide overflow-x-auto overflow-y-hidden">
            <div
                className={cn(
                    'relative flex min-w-[800px] flex-row items-center justify-between px-[5%] py-2 pb-10 text-sm sm:min-w-[600px] md:min-w-[700px] lg:min-w-[800px]',
                    direction === 'vertical' && 'flex-col px-0 pt-2',
                    className
                )}
            >
                {steps?.map((step, index) => {
                    const isActive = index === currentStep || step?.isComplete
                    const isCompleted = index < currentStep || step?.isComplete

                    return (
                        <div
                            key={step?.label}
                            className={cn(
                                'flex w-full flex-row items-center last:w-auto',
                                direction === 'vertical' && 'items-start'
                            )}
                            ref={(el: any) => (stepRefs.current[index] = el)}
                        >
                            <div
                                className={cn(
                                    'z-10 flex flex-col items-center bg-white text-center',
                                    direction === 'vertical' &&
                                        'flex-row items-start'
                                )}
                            >
                                <div
                                    className={`flex h-6 w-6 items-center justify-center rounded-full ${
                                        isCompleted || isActive
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-grayscale-100 text-gray-400'
                                    }`}
                                >
                                    {isCompleted ? (
                                        <span className="leading-none text-xs">✔</span>
                                    ) : (
                                        <span className="h-2 w-2 rounded-full bg-white" />
                                    )}
                                </div>
                                <section
                                    className={cn(
                                        'absolute mt-7 flex min-w-[10%] max-w-[120px] flex-col',
                                        direction === 'vertical' &&
                                            '-mt-1 ms-10 items-start'
                                    )}
                                >
                                    <span
                                        className={`mt-2 leading-tight ${
                                            isActive
                                                ? 'font-semibold text-blue-500'
                                                : 'text-gray-400'
                                        }`}
                                    >
                                        {step?.label}
                                    </span>
                                    <span
                                        className={cn(
                                            `mt-1 text-xs leading-tight ${
                                                isActive
                                                    ? 'text-blue-400'
                                                    : 'text-gray-300'
                                            }`,
                                            direction === 'vertical' &&
                                                'text-start'
                                        )}
                                    >
                                        {step?.descriptions}
                                    </span>
                                </section>
                            </div>

                            {index < steps.length - 1 && (
                                <div
                                    className={cn(
                                        `h-0.5 w-full bg-grayscale-200`,
                                        direction === 'vertical' &&
                                            '-ms-4 h-14 w-0.5'
                                    )}
                                >
                                    <div
                                        className={cn(
                                            isCompleted
                                                ? `h-full bg-primary-500`
                                                : '',
                                            direction === 'vertical' && 'h-1'
                                        )}
                                        style={
                                            direction === 'horizontal'
                                                ? {
                                                      width: `${
                                                          (currentStep <
                                                          steps?.length
                                                              ? currentStep -
                                                                index
                                                              : currentStep -
                                                                index -
                                                                1) * 100
                                                      }%`,
                                                  }
                                                : {
                                                      height: `${
                                                          (currentStep <
                                                          steps?.length
                                                              ? currentStep -
                                                                index
                                                              : currentStep -
                                                                index -
                                                                1) * 100
                                                      }%`,
                                                  }
                                        }
                                    />
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default OrderStepper

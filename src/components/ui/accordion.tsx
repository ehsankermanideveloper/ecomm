'use client'

import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'

import { cn } from '@/lib/utils'

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef<
    React.ElementRef<typeof AccordionPrimitive.Item>,
    React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
    <AccordionPrimitive.Item
        ref={ref}
        className={cn('flex flex-col gap-3 border-b', className)}
        {...props}
    />
))
AccordionItem.displayName = 'AccordionItem'

interface AccordionTriggerProps
    extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
    hasIcon?: boolean
}

const AccordionTrigger = React.forwardRef<
    React.ElementRef<typeof AccordionPrimitive.Trigger>,
    AccordionTriggerProps
>(({ className, children, disabled, hasIcon = true, ...props }, ref) => {
    const triggerClassName = cn(
        'flex flex-1 items-center justify-between font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180',
        className
    )

    if (disabled) {
        return (
            <div className="flex">
                <div className={triggerClassName} aria-disabled="true">
                    {children}
                    {hasIcon && (
                        <ChevronDown className="h-4 w-4 transition-transform duration-200" />
                    )}
                </div>
            </div>
        )
    }

    return (
        <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
                ref={ref}
                className={triggerClassName}
                disabled={disabled}
                {...props}
            >
                {children}
                {hasIcon && (
                    <ChevronDown className="h-4 w-4 transition-transform duration-200" />
                )}
            </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
    )
})
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
    React.ElementRef<typeof AccordionPrimitive.Content>,
    React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, forceMount = true, ...props }, ref) => (
    <AccordionPrimitive.Content
        ref={ref}
        forceMount={forceMount}
        className="overflow-hidden transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
        {...props}
    >
        <div className={cn('', className)}>{children}</div>
    </AccordionPrimitive.Content>
))

AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

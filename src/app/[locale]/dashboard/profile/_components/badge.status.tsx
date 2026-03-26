import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

export enum UserStatusEnum {
    INACTIVE = 0,
    ACTIVE = 1,
    SUSPEND = 2,
    DELETED = 3,
}

const badgeVariants = cva(
    'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
    {
        variants: {
            variant: {
                default:
                    'border-primary-500 bg-primary-50 text-primary-foreground hover:bg-primary-50/80',
                secondary:
                    'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
                destructive:
                    'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80',
                outline: 'text-foreground',
            },
            status: {
                [UserStatusEnum.ACTIVE]: 'border-success-500',
                [UserStatusEnum.INACTIVE]: 'border-warning-500',
                [UserStatusEnum.SUSPEND]: 'border-warning-500',
                [UserStatusEnum.DELETED]: 'border-error-400',
            },
            statusStyle: {
                background:
                    'bg-success-50 text-success-700 hover:bg-success-50/80',
                outline: 'text-success-700 bg-transparent hover:bg-success-50',
            },
        },
        compoundVariants: [
            // Active status - Background style
            {
                status: UserStatusEnum.ACTIVE,
                statusStyle: 'background',
                class: 'bg-success-50 text-success-700 hover:bg-success-50/80',
            },
            // Active status - Outline style
            {
                status: UserStatusEnum.ACTIVE,
                statusStyle: 'outline',
                class: 'text-success-700 bg-transparent hover:bg-success-50',
            },
            // Inactive status - Background style
            {
                status: UserStatusEnum.INACTIVE,
                statusStyle: 'background',
                class: 'bg-warning-50 text-warning-700 hover:bg-warning-50/80',
            },
            // Inactive status - Outline style
            {
                status: UserStatusEnum.INACTIVE,
                statusStyle: 'outline',
                class: 'text-warning-700 bg-transparent hover:bg-warning-50',
            },
            // Suspend status - Background style
            {
                status: UserStatusEnum.SUSPEND,
                statusStyle: 'background',
                class: 'bg-warning-50 text-warning-700 hover:bg-warning-50/80',
            },
            // Suspend status - Outline style
            {
                status: UserStatusEnum.SUSPEND,
                statusStyle: 'outline',
                class: 'text-warning-700 bg-transparent hover:bg-warning-50',
            },
            // Deleted status - Background style
            {
                status: UserStatusEnum.DELETED,
                statusStyle: 'background',
                class: 'bg-error-100 text-error-600 hover:bg-error-100/80',
            },
            // Deleted status - Outline style
            {
                status: UserStatusEnum.DELETED,
                statusStyle: 'outline',
                class: 'text-error-600 bg-transparent hover:bg-error-100',
            },
        ],
        defaultVariants: {
            variant: 'default',
            status: undefined,
            statusStyle: 'background',
        },
    }
)

export interface BadgeStatusProps
    extends React.HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof badgeVariants> {
    status?: UserStatusEnum
    statusStyle?: 'background' | 'outline'
}

function BadgeStatus({
    className,
    variant,
    status,
    statusStyle = 'background',
    ...props
}: BadgeStatusProps) {
    return (
        <div
            className={cn(
                badgeVariants({ variant, status, statusStyle }),
                className
            )}
            {...props}
        />
    )
}

export { BadgeStatus, badgeVariants }

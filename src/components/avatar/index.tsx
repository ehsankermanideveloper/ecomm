import {
    AvatarFallback,
    AvatarImage,
    Avatar as AvatarShadcn,
} from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

type AvatarProps = {
    src: string
    alt: string
    fallback?: ReactNode
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
    status?: 'online' | 'offline'
    className?: string
    badge?: 'right-top' | 'left-top' | 'right-bottom' | 'left-bottom'
}

export function Avatar({
    alt,
    src,
    className,
    fallback,
    size = 'md',
    status,
    badge = 'right-top',
}: AvatarProps) {
    const badgeSpace = {
        xs: '0',
        sm: '0',
        md: '0',
        lg: '0',
        xl: '1',
        '2xl': '1',
    }
    const badgeSize = {
        xs: 'w-2 h-2',
        sm: 'w-2 h-2',
        md: 'w-3 h-3',
        lg: 'w-3 h-3',
        xl: 'w-3 h-3',
        '2xl': 'w-3 h-3',
    }

    const badgeLocation = {
        'right-top': `right-${badgeSpace[size]} top-${badgeSpace[size]}`,
        'left-top': `left-${badgeSpace[size]} top-${badgeSpace[size]}`,
        'right-bottom': `right-${badgeSpace[size]} bottom-${badgeSpace[size]}`,
        'left-bottom': `left-${badgeSpace[size]} bottom-${badgeSpace[size]}`,
    }

    const sizeClasses = {
        xs: 'w-[1.5rem] h-[1.5rem]',
        sm: 'w-[2rem] h-[2rem]',
        md: 'w-[2.5rem] h-[2.5rem]',
        lg: 'w-[40.5rem] h-[40.5rem]',
        xl: 'w-[3.5rem] h-[3.5rem]',
        '2xl': 'w-[4rem] h-[4rem]',
    }

    const statusClasses = {
        online: 'bg-green-500',
        offline: 'bg-red-500',
    }

    return (
        <div className={cn(sizeClasses[size], 'relative', className)}>
            {status && (
                <span
                    className={cn(
                        'absolute z-10 rounded-full border-2 border-white',
                        badgeSize[size],
                        badgeLocation[badge],
                        statusClasses[status]
                    )}
                ></span>
            )}
            <AvatarShadcn className={cn(sizeClasses[size], className)}>
                <AvatarImage src={src} alt="@shadcn" />
                <AvatarFallback>{fallback}</AvatarFallback>
            </AvatarShadcn>
        </div>
    )
}

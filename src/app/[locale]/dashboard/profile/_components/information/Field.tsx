import { cn } from '@/lib/utils'
import { IconProps } from 'iconsax-react'
import { FC, ReactNode } from 'react'

interface IField {
    className?: string
    Icon: FC<IconProps>
    name?: string
    value?: ReactNode
}

export const Field: FC<IField> = ({ className, Icon, name, value }) => {
    return (
        <div className={cn('grid grid-cols-7 text-grayscale-90 font-medium', className)}>
            <span className="col-span-1 flex gap-2 text-grayscale-700">
                <Icon
                    variant="Outline"
                    size={16}
                    className="text-primary-600"
                />
                {name}
            </span>

            {typeof value === 'string' ? <span className='col-span-6'>{value}</span> : value}
        </div>
    )
}

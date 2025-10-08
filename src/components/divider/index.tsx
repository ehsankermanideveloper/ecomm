import { cn } from '@/lib/utils'
import React from 'react'

interface DividerProps {
    direction?: 'horizontal' | 'vertical'
    color?: string
    size?: string
    length?: string
    margin?: string
    className?: string
}

const Divider: React.FC<DividerProps> = ({
    direction = 'horizontal',
    size = '1px',
    length = '100%',
    className,
}) => {
    const isHorizontal = direction === 'horizontal'

    const dividerStyle: React.CSSProperties = {
        width: isHorizontal ? length : size,
        height: isHorizontal ? size : length,

        border: 'none',
        borderRadius: '2px',
    }

    return <div className={cn('bg-grayscale-200',className)} style={dividerStyle} />
}

export default Divider

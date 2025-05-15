'use client'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { RowHorizontal, RowVertical } from 'iconsax-react'
import { useEffect, useState, type FC } from 'react'

export type ProductDirection = 'horizontal' | 'vertical'

interface ChangeProductDirectionItemProps {
    onChange: (value: ProductDirection) => void
    className?: string
    value?: ProductDirection
}

const ChangeProductDirectionItem: FC<ChangeProductDirectionItemProps> = ({
    value,
    onChange,
    className,
}) => {
    const [direction, setDirection] = useState<ProductDirection>('horizontal')

    useEffect(() => {
        if (value && value !== direction) setDirection(value)
    }, [value])

    const handleSetDirection = (value: ProductDirection) => setDirection(value)

    useEffect(() => {
        onChange(direction)
    }, [direction])

    return (
        <div className="flex flex-row items-center lg:gap-2">
            <Button
                onClick={() => handleSetDirection('horizontal')}
                className={
                    (cn(
                        'h-12 w-12 border-[0.0625rem] border-grayscale-100 p-0 hover:bg-red-400'
                    ),
                    direction === 'horizontal'
                        ? 'bg-[#4A8CE7] text-[#fff]'
                        : 'bg-transparent text-[#B0B0B0]')
                }
            >
                <RowHorizontal className="h-5 w-5" />
            </Button>
            <Button
                onClick={() => handleSetDirection('vertical')}
                className={
                    (cn(
                        'h-12 w-12 border-[0.0625rem] border-grayscale-100 hover:bg-red-400'
                    ),
                    direction == 'vertical'
                        ? 'bg-[#4A8CE7] text-[#fff]'
                        : 'bg-transparent text-[#B0B0B0]')
                }
            >
                <RowVertical className="h-5 w-5" />
            </Button>
        </div>
    )
}
export default ChangeProductDirectionItem

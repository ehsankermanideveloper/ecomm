import { cn } from '@/lib/utils'
import { FC, useId } from 'react'
interface IVariantColorProps {
    colors?: string[]
    className?: string
}

export const VariantColor: FC<IVariantColorProps> = (props) => {
    const id = useId()
    if (!props?.colors?.length) return null

    return (
        <div
            className={cn(
                'absolute start-3 top-3 z-10 flex flex-col items-center',
                props?.className
            )}
        >
            {props?.colors?.map((color, index) => (
                <div
                    key={id + index}
                    className={`-mt-1.5 h-5 w-5 rounded-full border-2 border-[#EEEEEE] first:mt-0`}
                    style={{ backgroundColor: color, zIndex: 5 - index }}
                />
            ))}
        </div>
    )
}

'use client'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
    selectProductListCartDirection,
    setProductListCartDirection,
} from '@/redux/productListCartDirection/productListCartDirectionSlice'
import { RowHorizontal, RowVertical } from 'iconsax-react'
import { type FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'

export type ProductDirection = 'horizontal' | 'vertical'

interface ChangeProductDirectionItemProps {
    className?: string
}

const ChangeProductDirectionItem: FC<
    ChangeProductDirectionItemProps
> = ({}) => {
    const dispatch = useDispatch()
    const direction = useSelector(selectProductListCartDirection)

    const handleSetDirection = (value: ProductDirection) =>
        dispatch(setProductListCartDirection(value))

    return (
        <div className="flex flex-row items-center gap-2">
            <Button
                variant={direction === 'vertical' ? 'default' : 'outline'}
                onClick={() => handleSetDirection('vertical')}
                className={cn('h-10 w-10 rounded-[10px] !p-0')}
            >
                <RowVertical size={20} />
            </Button>
            <Button
                variant={direction === 'horizontal' ? 'default' : 'outline'}
                onClick={() => handleSetDirection('horizontal')}
                className={cn('h-10 w-10 rounded-[10px] !p-0')}
            >
                <RowHorizontal size={20} />
            </Button>
        </div>
    )
}
export default ChangeProductDirectionItem

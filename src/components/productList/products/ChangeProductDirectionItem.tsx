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
        <div className="flex flex-row items-center lg:gap-2">
            <Button
                onClick={() => handleSetDirection('horizontal')}
                className={
                    (cn(
                        'h-12 w-12 border-[0.0625rem] border-grayscale-100 p-0 hover:bg-red-400'
                    ),
                    direction === 'horizontal'
                        ? 'bg-primary-600 text-[#fff]'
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
                        ? 'bg-primary-600 text-[#fff]'
                        : 'bg-transparent text-[#B0B0B0]')
                }
            >
                <RowVertical className="h-5 w-5" />
            </Button>
        </div>
    )
}
export default ChangeProductDirectionItem

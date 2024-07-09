import type { FC } from 'react'
import { FilterItem } from '../types'

interface SelectProps {
    data: FilterItem
    className?: string
}

const Select: FC<SelectProps> = ({ data, className }) => {
    return <>Select</>
}
export default Select

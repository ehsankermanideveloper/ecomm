import type { FC } from 'react'
import { FilterItem } from '../types'

interface ListProps {
    data: FilterItem
    className?: string
}

const List: FC<ListProps> = ({ data, className }) => {
    return <>List</>
}
export default List

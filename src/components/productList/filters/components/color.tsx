import type { FC } from 'react'
import { Attribute, FilterItem } from '../types'

interface colorProps {
    data: Attribute
    className?: string
}

const color: FC<colorProps> = ({ data, className }) => {
    console.log(data)
    return <></>
}
export default color

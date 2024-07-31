import type { FC } from 'react'
import { Attribute, Brand } from '../types'
import Checkbox from './Checkbox'
import Color from './color'
import FulfillmentSlider from './FulfillmentSlider'
import PriceRangSlider from './priceRangSlider'
import Radio from './Radio'
import RealNumber from './RealNumber'
import Select from './Select'
import TextFilter from './Text'

interface ShowFilterItemProps {
    data: Attribute
    className?: string
}

const ShowFilterItem: FC<ShowFilterItemProps> = ({ data, className }) => {
    switch (data.type) {
        case 'buttonSelect':
            return <Color data={data} className={className} />
        case 'select':
            return <Checkbox data={data} className={className} />
        case 'text':
            return <TextFilter data={data} className={className} />
        case 'color':
            return <Color data={data} className={className} />
        case 'image':
            return <TextFilter data={data} className={className} />

        case 'customRange':
            return <FulfillmentSlider data={data} className={className} />
        case 'list':
            return <Checkbox data={data} className={className} />
        case 'radio':
            return <Radio data={data} className={className} />
        case 'realNumber':
            return <RealNumber data={data} className={className} />
        case 'select':
            return <Select data={data} className={className} />

        default:
            return <></>
            break
    }
}
export default ShowFilterItem

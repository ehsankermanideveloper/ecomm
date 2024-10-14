import { AttributesType } from '@/queries/productList/getProductList'
import type { FC } from 'react'
import Checkbox from './Checkbox'
import Color from './color'

interface ShowFilterItemProps {
    value?: boolean
    data: AttributesType
    className?: string
    fieldName: string
    onChange?: (value: boolean) => void
}

const ShowFilterItem: FC<ShowFilterItemProps> = (props) => {
    switch (props.data.type) {
        case 'buttonSelect':
            return <Color {...props} />
        case 'select':
            return <Checkbox {...props} />

        case 'color':
            return <Color {...props} />

        // case 'customRange':
        //     return <FulfillmentSlider {...props} />
        case 'list':
            return <Checkbox {...props} />
        // case 'radio':
        //     return <Radio {...props} />
        // case 'realNumber':
        //     return <RealNumber {...props} />
        // case 'select':
        //     return <Select {...props} />

        default:
            return <></>
            break
    }
}
export default ShowFilterItem

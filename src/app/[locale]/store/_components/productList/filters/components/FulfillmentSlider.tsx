import type { FC } from 'react'
import { FilterItem } from '../types'
import RangeSliderWithCustomSteps from '@/components/RangeSliderWithCustomSteps.tsx'

interface FulfillmentSliderProps {
    data: FilterItem
    className?: string
}

const FulfillmentSlider: FC<FulfillmentSliderProps> = ({}) => {
    return (
        <RangeSliderWithCustomSteps
            steps={['today', 'tomorrow', '2 days', 'Anytime']}
        />
    )
}
export default FulfillmentSlider

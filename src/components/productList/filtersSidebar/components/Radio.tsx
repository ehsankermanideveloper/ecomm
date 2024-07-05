import type { FC } from 'react';
import { FilterItem } from '../types';

interface RadioProps {
    data: FilterItem
    className?: string
}

const Radio: FC<RadioProps> = ({data,className}) => {
        return (<>Radio</>);
}
export default Radio;
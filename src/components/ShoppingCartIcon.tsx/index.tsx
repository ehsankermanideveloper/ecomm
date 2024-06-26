import { ShoppingCart } from 'iconsax-react';
import type { FC } from 'react';
import { Badge } from '../ui/badge';

interface indexProps {}

const ShoppingCartIcon: FC<indexProps> = ({}) => {
        return (<div className='relative pr-2'>  
            <ShoppingCart size="24" color="#070707" />
            <Badge className='absolute -top-1 right-0 bg-[#4a8ce7] text-[#ffffff] w-4 h-4 p-0 flex items-center justify-center'>1</Badge>
            </div>
        );
}
export default ShoppingCartIcon;
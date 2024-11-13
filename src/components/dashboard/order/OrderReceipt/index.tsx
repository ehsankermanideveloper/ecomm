import { Link } from '@/navigation'
import { ReceiptDiscount } from 'iconsax-react'
import type { FC } from 'react'

interface OrderReceiptProps {}

const OrderReceipt: FC<OrderReceiptProps> = ({}) => {
    return (
        <div className="ms-auto flex items-center gap-2 font-medium text-[#3570DB]">
            <ReceiptDiscount size="1.25rem" variant="Outline" />
            <Link
                // @ts-expect-error
                href={'#'}
                className="underline"
            >
                Download Your Receipt
            </Link>
        </div>
    )
}
export default OrderReceipt

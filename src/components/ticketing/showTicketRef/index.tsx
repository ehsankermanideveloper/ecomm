const clientUrl = process.env.NEXT_PUBLIC_CLIENT_URL
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import {
    Ticket,
    TicketTypeEnum,
    OrderReference,
    ProductReference,
} from '@/queries/ticketing/useTicketingData'
import type { FC } from 'react'

interface ShowTicketRefProps {
    ticket: Ticket
    className: string
}

const ShowTicketRef: FC<ShowTicketRefProps> = ({ ticket, className }) => {
    if (!ticket?.reference) return null

    switch (ticket?.refType) {
        case TicketTypeEnum.PRODUCT: {
            const productRef = ticket?.reference as ProductReference
            return (
                <Link
                    className={cn('text-blue-400 underline text-xs lg:text-base', className)}
                    target="_blank"
                    href={`${clientUrl}/en/product/${productRef?.productId}/${productRef?.slug}`}
                >
                    {productRef.name}
                </Link>
            )
        }

        case TicketTypeEnum.ORDER: {
            const orderRef = ticket?.reference as OrderReference
            return (
                <Link
                    className={cn('text-blue-400 underline text-xs lg:text-base', className)}
      
                    href={`/dashboard/order/current/details/${orderRef?.orderCode}`}
                >
                    Order #{orderRef?.orderCode}
                </Link>
            )
        }

        case TicketTypeEnum.OTHER:
            return <span>Other: {ticket?.title}</span>

        default:
            return null
    }
}

export default ShowTicketRef

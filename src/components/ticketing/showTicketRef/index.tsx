const clientUrl = process.env.NEXT_PUBLIC_CLIENT_URL
import { cn } from '@/lib/utils'
import { OrderTabEnum } from '@/queries/order/useOrderCount'

import {
    OrderReference,
    Ticket,
    TicketTypeEnum,
} from '@/queries/ticketing/useTicketingData'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import type { FC } from 'react'

interface ShowTicketRefProps {
    ticket?: Ticket
    className: string
}

const ShowTicketRef: FC<ShowTicketRefProps> = ({ ticket, className }) => {
    const { locale } = useParams()
    if (!ticket?.refId) return null

    switch (ticket?.refType) {
        case TicketTypeEnum.PRODUCT: {
            const productRef = ticket?.reference
            return (
                <Link
                    className={cn(
                        'text-xs text-blue-400 underline lg:text-base',
                        className
                    )}
                    target="_blank"
                    href={`${clientUrl}/${locale}/product/${productRef?.productId}/${productRef?.slug}`}
                >
                    {productRef?.name}
                </Link>
            )
        }

        case TicketTypeEnum.ORDER: {
            const orderRef = ticket?.reference as OrderReference
            return (
                <Link
                    className={cn(
                        'text-xs text-blue-400 underline lg:text-base',
                        className
                    )}
                    href={`/${locale}/dashboard/order/${OrderTabEnum.PENDING}/details/${orderRef?.orderCode}`}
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

'use client'
import HeaderOrderCard from '@/components/dashboard/order/headerOrderCard'
import CardOrderShipping from '@/components/dashboard/order/shipping'
import { useRouter } from '@/navigation'
import { ResultOrder } from '@/queries/order/type'
import { useParams } from 'next/navigation'
import OrderItemOnList from '../CardOrderItem/OrderItemOnList'
import { useTranslations } from 'next-intl'

export default function CardOrderOnList(order: ResultOrder) {
    const router = useRouter()
    const { type, code } = useParams()
    const t = useTranslations()
    const { status, items: products, orderCode, cart } = order
    // const [showProduct, setShowProduct] = useState<boolean>(true)

    const handleClick = (id: string) => {
        // @ts-expect-error
        if (!code) router.push(`/dashboard/order/${type}/details/${id}`)
    }


    return (
        <div className="relative z-0 rounded-2xl border border-grayscale-100 bg-white px-3 py-4 lg:px-6">
            {/* header */}
            <button
                type="button"
                className="w-full"
                onClick={() => orderCode && handleClick(orderCode)}
            >
                <HeaderOrderCard {...order} />

                <section className="hidden lg:flex">
                   
                    {status && (
                        <CardOrderShipping order={order} cart={cart} />
                    )}
                </section>
            </button>

            {/* items */}
            <div className="py-4">
                <div className="relative z-50 flex items-center justify-between text-[#252525]">
                    <span className="font-semibold lg:text-lg">
                        {t('item')} ({products?.length})
                    </span>

                    {/* <button
                        type="button"
                        onClick={() => setShowProduct(!showProduct)}
                    >
                        {showProduct ? (
                            <ArrowUp2 variant="Outline" size="1.5rem" />
                        ) : (
                            <ArrowDown2 variant="Outline" size="1.5rem" />
                        )}
                    </button> */}
                </div>

                {/* list product */}
                <div
                    className={`relative flex w-full flex-col gap-3 duration-200 ${!code ? 'cursor-pointer' : ''}`}
                    onClick={() => orderCode && handleClick(orderCode)}
                >
                    {products?.map((item) => (
                        <OrderItemOnList key={item?.id} {...item} />
                    ))}
                </div>
            </div>

            {/* {status?.type === OrderStatusTypeEnum.DELIVERED && <OrderReceipt />} */}
        </div>
    )
}

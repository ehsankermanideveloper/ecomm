interface Seller {
    store?: { name?: string; storeSalesCount?: number }
    price?: number
}

interface SellersProps {
    sellers: Seller[]
    currencySymbol: string
}

export default function Sellers({ sellers, currencySymbol }: SellersProps) {
    if (!sellers || sellers.length <= 1) return null

    return (
        <div className="mt-8 flex flex-col gap-3">
            <span className="text-base font-bold text-grayscale-950 md:text-lg">
                سایر فروشندگان
            </span>
            <div className="flex flex-col gap-4">
                {sellers.slice(0, 3).map((seller, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
                    >
                        <div className="flex items-center gap-3">
                            <img
                                className="h-12 w-12 rounded-full"
                                src="/images/product/seller-default.png"
                                alt="shop"
                            />
                            <div>
                                <span className="text-sm font-semibold text-grayscale-950">
                                    {seller.store?.name || 'فروشگاه'}
                                </span>
                                <span className="block text-xs text-grayscale-600">
                                    {seller.store?.storeSalesCount || 0} فروش
                                </span>
                            </div>
                        </div>
                        <div className="text-left">
                            <span className="text-sm font-bold text-primary-600">
                                {seller.price?.toLocaleString('fa-AF')}{' '}
                                {currencySymbol}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

interface Store {
    name: string
    storeSalesCount?: number
}

interface ShopSectionProps {
    store?: Store
}

export default function ShopSection({ store }: ShopSectionProps) {
    if (!store) return null

    return (
        <section className="flex flex-col gap-3">
            <span className="text-base font-semibold text-grayscale-700">
                فروشنده
            </span>

            <div className="flex items-center gap-4">
                <img
                    className="size-[56px] md:size-[72px]"
                    src="/images/product/seller-default.png"
                    alt="shop"
                    width={72}
                    height={72}
                />

                <div className="flex flex-col gap-3">
                    <span className="text-md font-semibold md:text-xl">
                        {store.name}
                    </span>
                    <span className="text-xs font-normal text-grayscale-700 md:text-base">
                        <span className="font-semibold text-grayscale-950">
                            {store.storeSalesCount || 0}{' '}
                        </span>
                        محصول فروخته شده
                    </span>
                </div>
            </div>
        </section>
    )
}

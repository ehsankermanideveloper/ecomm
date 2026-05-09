'use client'
import MyListCard from '@/components/dashboard/lists/card'
import Loading from '@/components/loading/Loading'
import LayoutMobile from '@/components/mobileLayout'
import { Button } from '@/components/ui/button'
import { useRouter } from '@/navigation'
import useFavorites from '@/queries/wishlists/useFavorites'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

export default function Wishlist() {
    const router = useRouter()
    const t = useTranslations()
    const { data, isPending } = useFavorites()

    if (isPending) {
        return <Loading />
    }

    return (
        <LayoutMobile
            title={t('my-list')}
            className="flex h-full flex-col rounded-2xl bg-white px-6 py-7"
        >
            <ul className="mb-10 flex border-b border-grayscale-100 text-lg font-medium">
                <li className="-mb-[1px] border-b-4 border-primary-600 pb-2">
                    <button
                        type="button"
                        className="flex items-center gap-2.5 capitalize text-primary-500"
                    >
                        {t('favorite-list')}
                        <div className="flex aspect-square w-5 items-center justify-center rounded-full bg-primary-600 text-xs text-white">
                            {data?.result?.length ?? 0}
                        </div>
                    </button>
                </li>
            </ul>

            {!data?.result?.length ? (
                <div className="flex h-[60vh] flex-col items-center justify-center gap-6">
                     <Image
                   loading="lazy"
                        src="/images/dashboard/no-mylist.svg"
                        alt=""
                        width={250}
                        height={200}
                    />
                    <p className="text-xl font-semibold lg:text-2xl">
                        {t('wishlist-empty')}
                    </p>
                    <p className="max-w-[322px] text-center text-sm font-medium text-grayscale-700">
                        {t('wishlist-empty-description')}
                    </p>
                    <Button
                        type="button"
                        className="rounded-lg px-4 py-2.5"
                        onClick={() => router.push('/search')}
                    >
                        {t('view-products')}
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                    {data?.result?.map(({ id, product, productInstance }) => (
                        <MyListCard
                            {...{ id, product, productInstance }}
                            key={id}
                        />
                    ))}
                </div>
            )}
        </LayoutMobile>
    )
}

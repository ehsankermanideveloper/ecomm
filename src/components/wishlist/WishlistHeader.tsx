'use client'
import { useRouter } from '@/navigation'
import useFavorites from '@/queries/wishlists/useFavorites'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Fragment } from 'react'
import PopoverCustom from '../popover'
import ShowPrice from '../showPrice'
import { Button } from '../ui/button'
import { PopoverContent, PopoverTrigger } from '../ui/popover'
import WishlistIcon from '../wishListIcon/wishlistIcon'

const WishlistHeader = () => {
    const t = useTranslations()
    const { data, isSuccess } = useFavorites()

    const router = useRouter()
    const favoriteList = data?.result

    const favorites = useTranslations()

    const handleAllFavorites = () => {
        // @ts-expect-error
        router.push('/dashboard/myList')
    }

    return (
        <PopoverCustom>
            <PopoverTrigger className="flex items-center gap-2 bg-transparent ps-0 font-medium text-base-black hover:bg-transparent data-[state=open]:bg-transparent">
                <WishlistIcon />
                {favorites('favorites')}
            </PopoverTrigger>

            {(favoriteList?.length ?? 0) == 0 ? (
                <PopoverContent className="m-auto flex w-[16.875rem] flex-row justify-center bg-white p-5">
                    {t('wishlist-is-empty')}
                </PopoverContent>
            ) : (
                <PopoverContent className="relative flex max-h-[28rem] w-[26.875rem] flex-col overflow-hidden rounded-[0.5rem] p-0">
                    <div className="sticky top-0 z-10 w-full bg-white p-4 py-6 text-xl font-bold text-[#070707] shadow">
                        {favorites('favorites')} ({favoriteList?.length ?? 0})
                    </div>
                    {(favoriteList?.length ?? 0) > 0 && (
                        <>
                            <div className="max-h-[20rem] w-full overflow-y-auto">
                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                <div className="flex w-full flex-col">
                                    {isSuccess &&
                                        favoriteList?.map(
                                            (
                                                { product, productInstance },
                                                index
                                            ) => (
                                                <Fragment key={product?.id}>
                                                    {index > 0 && (
                                                        <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                                    )}

                                                    <div className="flex w-full justify-start gap-2 p-4">
                                                        <Image
                                                            priority={false}
                                                            className="h-24 w-24"
                                                            src={
                                                                product
                                                                    ?.galleries?.[0]
                                                                    ?.file?.link
                                                            }
                                                            alt=""
                                                            width={94}
                                                            height={94}
                                                        />
                                                        <section className="mt-4 flex w-full flex-col gap-2">
                                                            <div className="flex flex-row justify-between text-base font-bold text-[#070707]">
                                                                <span>
                                                                    {
                                                                        product?.name
                                                                    }
                                                                    <span className="ms-2 text-base font-light text-[#101622]">
                                                                        {
                                                                            product?.modelName
                                                                        }
                                                                    </span>
                                                                </span>
                                                                <span>
                                                                    <ShowPrice
                                                                        price={
                                                                            productInstance.formattedPrice
                                                                        }
                                                                    />
                                                                </span>
                                                            </div>
                                                            <div className="flex flex-row justify-between">
                                                                <span className="text-[0.8125rem] font-normal text-[#c69b08] underline">
                                                                    {
                                                                        productInstance
                                                                            ?.store
                                                                            ?.name
                                                                    }
                                                                </span>
                                                                {/* <span className="text-xs font-medium text-[#888] line-through">
                                                                    <ShowPrice
                                                                        price={
                                                                            productInstance.formattedPrice
                                                                        }
                                                                    />
                                                                </span> */}
                                                            </div>
                                                            <div>
                                                                {productInstance?.fieldsValue?.map(
                                                                    (item) => (
                                                                        <div
                                                                            key={
                                                                                item.id
                                                                            }
                                                                            className="flex flex-row justify-start gap-1 text-sm font-normal text-[#888]"
                                                                        >
                                                                            {
                                                                                item
                                                                                    ?.field
                                                                                    .name
                                                                            }
                                                                            :
                                                                            <span className="text-sm font-medium text-[#070707]">
                                                                                {
                                                                                    item.value
                                                                                }
                                                                            </span>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </section>
                                                    </div>
                                                </Fragment>
                                            )
                                        )}
                                </div>
                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                            </div>

                            <div className="sticky bottom-0 z-10 flex flex-row items-center justify-between bg-white p-4 shadow-xs-dark">
                                <Button
                                    className="w-full rounded-[0.75rem] border-primary-600 bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff]"
                                    onClick={handleAllFavorites}
                                >
                                    {favorites('View-All-Favorites')}
                                </Button>
                            </div>
                        </>
                    )}
                </PopoverContent>
            )}
        </PopoverCustom>
    )
}
export default WishlistHeader

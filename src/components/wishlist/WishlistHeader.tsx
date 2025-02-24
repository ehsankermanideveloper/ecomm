'use client'
import useDir from '@/hooks/useDir'
import { useRouter } from '@/navigation'
import useFavorites from '@/queries/wishlists/useFavorites'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Fragment } from 'react'
import ShowPrice from '../showPrice'
import { Button } from '../ui/button'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '../ui/navigation-menu'
import WishlistIcon from '../wishListIcon/wishlistIcon'

const WishlistHeader = () => {
    const t=useTranslations()
    const { data, isSuccess } = useFavorites()
    const dir = useDir()

    const router = useRouter()
    const favoriteList = data?.result

    const favorites = useTranslations('header.favorites')

    const handleAllFavorites = () => {
        // @ts-expect-error
        router.push('/dashboard/myList')
    }
    return (
        <div>
            <NavigationMenu className="bg-transparent" dir={dir}>
                <NavigationMenuList>
                    <NavigationMenuItem className="bg-transparent">
                        <NavigationMenuTrigger className="flex items-center gap-2 bg-transparent ps-0 font-medium text-base-black hover:bg-transparent data-[state=open]:bg-transparent">
                            <WishlistIcon />
                            {favorites('title')}
                        </NavigationMenuTrigger>

                        {(favoriteList?.length ?? 0) == 0 ? (
                            <NavigationMenuContent>
                                <div className="m-auto p-5 flex w-[16.875rem] flex-row justify-center bg-white">
                                    {t('wishlist-is-empty')}
                                </div>
                            </NavigationMenuContent>
                        ) : (
                            <NavigationMenuContent className="overflow-hidden rounded-[0.5rem] p-0">
                                <div className="relative flex max-h-[28rem] w-[26.875rem] flex-col overflow-hidden">
                                    <div className="sticky top-0 z-10 w-full bg-white p-4 py-6 text-xl font-bold text-[#070707] shadow">
                                        {favorites('title')} (
                                        {favoriteList?.length ?? 0})
                                    </div>
                                    {(favoriteList?.length ?? 0) > 0 && (
                                        <>
                                            <div className="max-h-[20rem] w-full overflow-y-auto">
                                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                                <div className="flex w-full flex-col">
                                                    {isSuccess &&
                                                        favoriteList?.map(
                                                            (
                                                                {
                                                                    product,
                                                                    productInstance,
                                                                },
                                                                index
                                                            ) => (
                                                                <Fragment
                                                                    key={
                                                                        product?.id
                                                                    }
                                                                >
                                                                    {index >
                                                                        0 && (
                                                                        <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                                                    )}

                                                                    <div className="flex w-full justify-start gap-2 p-4">
                                                                        <Image
                                                                            priority={
                                                                                false
                                                                            }
                                                                            className="h-24 w-24"
                                                                            src={
                                                                                product
                                                                                    ?.galleries?.[0]
                                                                                    ?.file
                                                                                    ?.link
                                                                            }
                                                                            alt=""
                                                                            width={
                                                                                94
                                                                            }
                                                                            height={
                                                                                94
                                                                            }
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
                                                                                <span className="text-xs font-medium text-[#888] line-through">
                                                                                    <ShowPrice
                                                                                        price={
                                                                                            productInstance.formattedPrice
                                                                                        }
                                                                                    />
                                                                                </span>
                                                                            </div>
                                                                            <div>
                                                                                {productInstance?.fieldsValue?.map(
                                                                                    (
                                                                                        item
                                                                                    ) => (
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
                                                    {favorites('button')}
                                                </Button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </NavigationMenuContent>
                        )}
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </div>
    )
}
export default WishlistHeader

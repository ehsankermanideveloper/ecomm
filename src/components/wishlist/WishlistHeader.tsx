'use client'
import { Heart } from 'iconsax-react'
import Image from 'next/image'
import { Fragment, type FC } from 'react'
import { Button } from '../ui/button'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '../ui/navigation-right-menu'
import { WishlistHeaderProps } from './type'
import Cookies from 'js-cookie'
import { useRouter } from '@/navigation'
import { Response } from '@/queries/types'
import { FavoritesResultType } from '@/queries/wishlists/getFavorite'

const WishlistHeader: FC<Response<FavoritesResultType[]>> = ({
    success,
    result,
    pagination,
}) => {
    const router = useRouter()

    const handleAllFavorites = () => {
        const accessToken = Cookies.get('accessToken')
        if (!accessToken) router.push('/auth?backUrl=/dashboard/myList')
        else router.push('/dashboard/myList')
    }
    return (
        <div className="z-30">
            <NavigationMenu className="bg-transparent">
                <NavigationMenuList>
                    <NavigationMenuItem className="bg-transparent">
                        <NavigationMenuTrigger className="flex flex-row items-start gap-2 bg-transparent pl-0">
                            <Heart size="1.5rem" color="#070707" />
                            <span className="flex flex-col items-start gap-2 text-sm font-normal">
                                Recorder
                                <span className="text-base font-semibold">
                                    My items
                                </span>
                            </span>
                        </NavigationMenuTrigger>

                        <NavigationMenuContent className="overflow-hidden rounded-[0.5rem] p-0">
                            <div className="relative flex max-h-[28rem] w-[26.875rem] flex-col overflow-hidden">
                                <div className="sticky top-0 z-10 w-full bg-white p-4 pt-6 text-xl font-bold text-[#070707] shadow">
                                    Favorites ({result?.length ?? 0})
                                </div>
                                <div className="max-h-[20rem] w-full overflow-y-auto">
                                    <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                    <div className="flex w-full flex-col">
                                        {success &&
                                            result?.map(
                                                (
                                                    {
                                                        product,
                                                        productInstance,
                                                    },
                                                    index
                                                ) => (
                                                    <Fragment key={product?.id}>
                                                        {index > 0 && (
                                                            <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                                        )}

                                                        <div className="flex w-full flex-row justify-start gap-2 p-4">
                                                            <Image
                                                                className="h-24 w-24"
                                                                src={
                                                                    product
                                                                        .galleries[0]
                                                                        .file
                                                                        .link
                                                                }
                                                                alt=""
                                                                width={94}
                                                                height={94}
                                                            />
                                                            <section className="mt-4 flex w-full flex-col gap-2">
                                                                <div className="flex flex-row justify-between text-base font-bold text-[#070707]">
                                                                    <span>
                                                                        {
                                                                            product.name
                                                                        }
                                                                        <span className="ms-2 text-base font-light text-[#101622]">
                                                                            {
                                                                                product.modelName
                                                                            }
                                                                        </span>
                                                                    </span>
                                                                    <span>
                                                                        {/* @ts-ignore */}
                                                                        {`${productInstance?.currency ?? '$'}${productInstance.price}`}
                                                                    </span>
                                                                </div>
                                                                <div className="flex flex-row justify-between">
                                                                    <span className="text-[0.8125rem] font-normal text-[#c69b08] underline">
                                                                        {
                                                                            productInstance
                                                                                ?.store
                                                                                .name
                                                                        }
                                                                    </span>
                                                                    <span className="text-xs font-medium text-[#888] line-through">
                                                                        {/* @ts-ignore */}
                                                                        {productInstance?.currency ??
                                                                            '$'}
                                                                        {
                                                                            productInstance.price
                                                                        }
                                                                    </span>
                                                                </div>
                                                                <div>
                                                                    {productInstance.fieldsValue.map(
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
                                                                                        .field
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
                                        View All Favorites
                                    </Button>
                                </div>
                            </div>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </div>
    )
}
export default WishlistHeader

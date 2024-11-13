// components/ButtonFavorite.tsx
'use client'

import { cn } from '@/lib/utils'
import addFavorite from '@/queries/wishlists/addFavorite'
import deleteFavorite from '@/queries/wishlists/deleteFavorite'
import getFavorite from '@/queries/wishlists/getFavorite'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Heart, Trash } from 'iconsax-react'
import { useEffect, useState } from 'react'

import { usePathname, useRouter } from '@/navigation'
import Cookies from 'js-cookie'
import { ButtonFavoriteProps } from './type'
import { Loader2 } from 'lucide-react'

export default function ButtonFavorite({
    place,
    productInstanceId,
    productInstanceSlug,
    productId,
    className,
    style,
    ...rest
}: ButtonFavoriteProps) {
    const router = useRouter()
    const pathname = usePathname()
    const queryClient = useQueryClient()
    const [status, setStatus] = useState(false)

    const { data: dataFav } = useQuery({
        queryKey: ['get-favorite'],
        queryFn: getFavorite,
    })

    useEffect(() => {
        const favoriteItem = dataFav?.result?.find(
            (item: any) => item.productInstance.id === productInstanceId
        )
        setStatus(!!favoriteItem)
    }, [dataFav, productInstanceId])

    const handleMutationSuccess = (newStatus: boolean) => {
        setStatus(newStatus)
        queryClient.refetchQueries({
            queryKey: ['get-favorite'],
            type: 'active',
        })
    }

    const addFav = useMutation({
        mutationKey: ['add-favorite', productInstanceId],
        mutationFn: addFavorite,
        onSuccess: () => handleMutationSuccess(true),
    })

    const deleteFav = useMutation({
        mutationKey: ['delete-favorite', productInstanceId],
        mutationFn: () =>
            productInstanceId
                ? deleteFavorite(productInstanceId)
                : Promise.resolve(),
        onSuccess: () => handleMutationSuccess(false),
    })

    const handleFavoriteClick = () => {
        const accessToken = Cookies.get('accessToken')
        if (!accessToken) {
            router.push({
                pathname: '/auth',
                query: { backUrl: pathname },
            })
        }
        if (status) {
            deleteFav.mutate()
        } else {
            const mutationData =
                place === 'page'
                    ? { productInstanceId }
                    : { productId, productInstanceSlug }

            addFav.mutate(mutationData)
        }
    }

    return (
        <>
            {style == 1 ||
                (!style && (
                    <button
                        type="button"
                        aria-label="favorite"
                        title="Add this product to your wish list"
                        className={cn(
                            'absolute end-2 top-2 z-10 aspect-square w-[2.5em] lg:w-[3em]',
                            className
                        )}
                        {...rest}
                    >
                        <div
                            className="flex aspect-square w-full items-center justify-center rounded-full bg-white"
                            style={{ boxShadow: '0px 4px 24px 0px #0000001A' }}
                            onClick={handleFavoriteClick}
                        >
                            <Heart
                                color={status ? '#F02D3A' : '#292D32'}
                                variant={status ? 'Bold' : 'Outline'}
                                className="aspect-square w-[1em] lg:w-[1.2em]"
                            />
                        </div>
                    </button>
                ))}

            {style == 2 && (
                <button
                    className="flex aspect-square w-12 items-center justify-center rounded-xl border border-[#DF5D54] text-[#DF5D54]"
                    onClick={() => {
                        deleteFav.mutate()
                    }}
                    title="Delete this product to your wish list"
                >
                    {deleteFav?.isPending ? (
                        <Loader2 className="animate-spin" />
                    ) : (
                        <Trash variant="Outline" size="1.5rem" />
                    )}
                </button>
            )}
        </>
    )
}

'use client'

import { cn } from '@/lib/utils'
import addFavorite from '@/queries/wishlists/addFavorite'
import deleteFavorite from '@/queries/wishlists/deleteFavorite'
import getFavorite from '@/queries/wishlists/getFavorite'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Heart, Trash } from 'iconsax-react'
import { useCallback, useEffect, useState } from 'react'

import { AuthModal } from '@/components/auth/AuthModal'
import Modal2 from '@/components/modals/modal2'
import { selectAuth } from '@/redux/auth/authSlice'
import { Loader2 } from 'lucide-react'
import { shallowEqual, useSelector } from 'react-redux'
import { ButtonFavoriteProps } from './type'

export default function ButtonFavorite({
    place,
    productInstanceId,
    productInstanceSlug,
    productId,
    className,
    style = 1,
    ...rest
}: ButtonFavoriteProps) {
    const queryClient = useQueryClient()
    const userData = useSelector(selectAuth, shallowEqual);
    const user = userData?.user
    const authStatus = userData?.status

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

    const handleMutationSuccess = async (newStatus: boolean) => {
        await queryClient.refetchQueries({
            queryKey: ['get-favorite'],
        })
        setStatus(newStatus)
    }

    const addFav = useMutation({
        mutationKey: ['add-favorite', productInstanceId],
        mutationFn: addFavorite,
        onSuccess: (res) => {
            if (res?.success) {
                handleMutationSuccess(true)
            }
        },
    })

    const deleteFav = useMutation({
        mutationKey: ['delete-favorite', productInstanceId],
        mutationFn: () =>
            productInstanceId
                ? deleteFavorite(productInstanceId)
                : Promise.resolve(),
        onSuccess: (res) => {
            if (res?.success) {
                handleMutationSuccess(false)
            }
        },
    })

    const handleFavoriteClick = useCallback(() => {
        if (user === null) {
            return
        }

        const mutationData =
            place === 'page'
                ? { productInstanceId }
                : { productId, productInstanceSlug }

        status ? deleteFav.mutate() : addFav.mutate(mutationData)
    }, [status, place, productInstanceId, productId, productInstanceSlug, user])

    useEffect(() => {
        if (authStatus === 'succeeded' && user !== null) {
        }
    }, [authStatus, user])

    if (authStatus === 'succeeded' && user !== null)
        return (
            <>
                {style == 1 && (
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
                            style={{
                                boxShadow: '0px 4px 24px 0px #0000001A',
                            }}
                            onClick={handleFavoriteClick}
                        >
                            <Heart
                                color={status ? '#F02D3A' : '#292D32'}
                                variant={status ? 'Bold' : 'Outline'}
                                className="aspect-square w-[1em] lg:w-[1.2em]"
                            />
                        </div>
                    </button>
                )}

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

    return (
        <Modal2
            trigger={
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
                        style={{
                            boxShadow: '0px 4px 24px 0px #0000001A',
                        }}
                    >
                        <Heart
                            color={status ? '#F02D3A' : '#292D32'}
                            variant={status ? 'Bold' : 'Outline'}
                            className="aspect-square w-[1em] lg:w-[1.2em]"
                        />
                    </div>
                </button>
            }
            component={() => <AuthModal />}
            modalName=""
            className="h-[80vh] max-w-md p-0"
            onClose={() => {}}
        />
    )
}

'use client'

import { cn } from '@/lib/utils'
import addFavorite from '@/queries/wishlists/addFavorite'
import deleteFavorite from '@/queries/wishlists/deleteFavorite'
import getFavorite from '@/queries/wishlists/getFavorite'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Heart, Trash } from 'iconsax-react'
import { useCallback, useEffect, useState } from 'react'

import { AuthModal } from '@/components/auth/AuthModal'
import Modal2 from '@/components/modals/modal2'
import { selectAuth } from '@/redux/auth/authSlice'
import { Loader2 } from 'lucide-react'
import { shallowEqual, useSelector } from 'react-redux'
import { ButtonFavoriteProps } from './type'
import useFavorites from '@/queries/wishlists/useFavorites'
import useParams from '@/components/auth/hooks/useParams'

export default function ButtonFavorite({
    place,
    productInstanceId,
    productInstanceSlug,
    productId,
    className,
    style = 1,
    ...rest
}: ButtonFavoriteProps) {
    const userData = useSelector(selectAuth, shallowEqual)
    const { clearParams } = useParams()
    const user = userData?.user
    const authStatus = userData?.status

    const [status, setStatus] = useState(false)

    const { data: dataFav, refetch } = useFavorites()
    useEffect(() => {
        if (dataFav) {
            const favoriteItem = dataFav?.result?.find(
                (item: any) => item.productInstance.id === productInstanceId
            )
            setStatus(!!favoriteItem)
        }
    }, [dataFav, productInstanceId])

    const handleMutationSuccess = async (newStatus: boolean) => {
        refetch()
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
                            'absolute end-2 top-2 z-10 flex aspect-square w-[2.5em] items-center justify-center rounded-full bg-white lg:w-[3em]',
                            className
                        )}
                        onClick={handleFavoriteClick}
                        style={{
                            boxShadow: '0px 4px 24px 0px #0000001A',
                        }}
                        {...rest}
                    >
                        {addFav.isPending || deleteFav?.isPending ? (
                            <Loader2 className="animate-spin text-primary-600" />
                        ) : (
                            <Heart
                                color={status ? '#F02D3A' : '#292D32'}
                                variant={status ? 'Bold' : 'Outline'}
                                className="aspect-square w-[1em] lg:w-[1.2em]"
                            />
                        )}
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
                            <Loader2 className="animate-spin text-primary-600" />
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
                        'absolute end-2 top-2 z-10 flex aspect-square w-[2.5em] items-center justify-center rounded-full bg-white lg:w-[3em]',
                        className
                    )}
                    style={{
                        boxShadow: '0px 4px 24px 0px #0000001A',
                    }}
                    {...rest}
                >
                    <Heart
                        color={status ? '#F02D3A' : '#292D32'}
                        variant={status ? 'Bold' : 'Outline'}
                        className="aspect-square w-[1em] lg:w-[1.2em]"
                    />
                </button>
            }
            component={(props) => <AuthModal onClose={props.handleClose} />}
            modalName=""
            className="h-full w-full p-0 lg:h-fit lg:w-fit"
            onClose={clearParams}
        />
    )
}

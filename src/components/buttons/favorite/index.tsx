'use client'

import { cn } from '@/lib/utils'
import addFavorite from '@/queries/wishlists/addFavorite'
import deleteFavorite from '@/queries/wishlists/deleteFavorite'
import { useMutation } from '@tanstack/react-query'
import { Heart, Trash } from 'iconsax-react'
import { useCallback, useEffect, useState } from 'react'

import { AuthModal } from '@/components/auth/AuthModal'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import useFavorites from '@/queries/wishlists/useFavorites'
import { selectAuth } from '@/redux/auth/authSlice'
import { Loader2 } from 'lucide-react'
import { shallowEqual, useSelector } from 'react-redux'
import { ButtonFavoriteProps } from './type'
import Modal2 from '@/components/modals/modal2'
import FavoriteDelete from './FavoriteDelete'
import { Button } from '@/components/ui/button'

export default function ButtonFavorite({
    place,
    productInstanceId,
    productInstanceSlug,
    productId,
    className,
    style = 1,
    ...rest
}: ButtonFavoriteProps) {
    const { setModal } = useShowModal()
    const userData = useSelector(selectAuth, shallowEqual)
    const user = userData?.user
    const authStatus = userData?.status

    const [status, setStatus] = useState(false)

    const { data: dataFav, refetch } = useFavorites()

    useEffect(() => {
        if (dataFav?.result?.length) {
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
        mutationKey: ['add-favorite', { productInstanceId }],
        mutationFn: addFavorite,
        onSuccess: (res) => {
            if (res?.success) {
                handleMutationSuccess(true)
            }
        },
    })

    const deleteFav = useMutation({
        mutationKey: ['delete-favorite', { productInstanceId }],
        mutationFn: deleteFavorite,
        onSuccess: (res) => {
            if (res?.success) {
                handleMutationSuccess(false)
            }
        },
    })

    const handleFavoriteClick = useCallback(() => {
        const mutationData =
            place === 'page'
                ? { productInstanceId }
                : { productId, productInstanceSlug }

        status
            ? deleteFav.mutateAsync(productInstanceId as string)
            : addFav.mutateAsync(mutationData)
    }, [status, place, productInstanceId, productId, productInstanceSlug, user])

    if (authStatus === 'succeeded' && user !== null)
        return (
            <>
                {style == 1 && (
                    <Button
                        variant={'ghost'}
                        type="button"
                        aria-label="favorite"
                        title="Add this product to your wish list"
                        className='p-2'
                        onClick={handleFavoriteClick}
                        
                        {...rest}
                        disabled={addFav.isPending || deleteFav?.isPending}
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
                    </Button>
                )}

                {style == 2 && (
                    <FavoriteDelete productId={productInstanceId as string} />
                )}
            </>
        )

    return (
        <Button
            variant={'ghost'}
            type="button"
            aria-label="favorite"
            title="Add this product to your wish list"
            
            {...rest}
            onClick={() => {
                setModal('auth')
            }}
        >
            <Heart
                color={status ? '#F02D3A' : '#292D32'}
                variant={status ? 'Bold' : 'Outline'}
                className="aspect-square w-[1em] lg:w-[1.2em]"
            />
        </Button>
    )
}

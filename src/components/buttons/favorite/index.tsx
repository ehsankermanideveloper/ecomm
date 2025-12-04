'use client'

import addFavorite from '@/queries/wishlists/addFavorite'
import deleteFavorite from '@/queries/wishlists/deleteFavorite'
import { useMutation } from '@tanstack/react-query'
import { Heart } from 'iconsax-react'
import { useEffect, useState } from 'react'

import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { Button } from '@/components/ui/button'
import useFavorites from '@/queries/wishlists/useFavorites'
import { selectAuth } from '@/redux/auth/authSlice'
import { Loader2 } from 'lucide-react'
import { shallowEqual, useSelector } from 'react-redux'
import FavoriteDelete from './FavoriteDelete'
import { ButtonFavoriteProps } from './type'
import { cn } from '@/lib/utils'
import { FavoritesResultType } from '@/queries/wishlists/getFavorite'

export default function ButtonFavorite({
    place,
    productInstanceId,
    productInstanceSlug,
    productId,
    className,
    iconClassName,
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
            const favoriteItem = dataFav?.result?.some(
                (item: FavoritesResultType) =>
                    item.productInstance.id === productInstanceId ||
                    item.product.id === productId
            )
            setStatus(favoriteItem)
        }
    }, [dataFav, productInstanceId, productId])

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

    const handleFavoriteClick = (e: any) => {
        e.preventDefault()
        if (authStatus === 'succeeded' && user !== null) {
            const mutationData =
                place === 'page'
                    ? { productInstanceId }
                    : { productId, productInstanceSlug }

            status
                ? deleteFav.mutateAsync(
                      (productInstanceId || productId) as string
                  )
                : addFav.mutateAsync(mutationData)
        } else {
            setModal('auth')
        }
    }

    if (style === 1)
        return (
            <Button
                variant={'ghost'}
                type="button"
                aria-label="favorite"
                title="Add this product to your wish list"
                className={cn('p-2', className)}
                onClick={handleFavoriteClick}
                {...rest}
                disabled={addFav.isPending || deleteFav?.isPending}
            >
                {addFav.isPending || deleteFav?.isPending ? (
                    <Loader2 className="animate-spin text-primary-600" />
                ) : (
                    <Heart
                        color={status ? '#F02D3A' : '#747b8e'}
                        variant={status ? 'Bold' : 'Outline'}
                        className="aspect-square w-4 lg:w-6"
                    />
                )}
            </Button>
        )

    if (style === 2)
        return <FavoriteDelete productId={productInstanceId as string} />

    return null
}

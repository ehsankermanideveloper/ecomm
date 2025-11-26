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

    const handleFavoriteClick = () => {
        if (authStatus === 'succeeded' && user !== null) {
            const mutationData =
                place === 'page'
                    ? { productInstanceId }
                    : { productId, productInstanceSlug }

            status
                ? deleteFav.mutateAsync(productInstanceId as string)
                : addFav.mutateAsync(mutationData)
        } else {
            setModal('auth')
        }
    }

    return (
        <>
            {style == 1 && (
                <Button
                    type="button"
                    aria-label="favorite"
                    title="Add this product to your wish list"
                    className={cn(
                        'h-9 w-9 rounded-full bg-base-white p-0 shadow-sm md:h-11 md:w-11',
                        className
                    )}
                    onClick={handleFavoriteClick}
                    {...rest}
                    disabled={addFav.isPending || deleteFav?.isPending}
                >
                    {addFav.isPending || deleteFav?.isPending ? (
                        <Loader2 className="animate-spin text-primary-600" />
                    ) : (
                        <Heart
                            variant={status ? 'Bold' : 'Outline'}
                            className={cn(
                                'aspect-square w-[1.25rem] md:w-[1.5rem]',
                                {
                                    'text-[#F02D3A]': status,
                                    'text-[#878FA4]': !status,
                                },
                                iconClassName
                            )}
                        />
                    )}
                </Button>
            )}

            {style == 2 && (
                <FavoriteDelete productId={productInstanceId as string} />
            )}
        </>
    )
}

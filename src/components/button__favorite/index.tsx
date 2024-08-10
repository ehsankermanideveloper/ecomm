'use client'
import { cn } from '@/lib/utils'
import addFavorite from '@/queries/wishlists/addFavorite'
import deleteFavorite from '@/queries/wishlists/deleteFavorite'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Heart } from 'iconsax-react'
import { useEffect, useState } from 'react'
import { type ButtonFavorite } from './type'
import getFavorite from '@/queries/wishlists/getFavorite'

export default function ButtonFavorite(props: ButtonFavorite) {
    const { productInstanceId, className, ...rest } = props

    const [status, setStatus] = useState(false)

    const { data: dataFav } = useQuery({
        queryKey: ['get-favorite'],
        queryFn: getFavorite,
    })

    useEffect(() => {
        if (dataFav?.success) {
            setStatus(
                dataFav?.result.filter(
                    (v: any) => v.productInstance.id === productInstanceId
                )
                    ? true
                    : false
            )
        }
    }, [dataFav])

    const addFav = useMutation({
        mutationKey: ['add-favorite'],
        mutationFn: addFavorite,
        onSuccess: (res) => {
            console.log(res)
            if (res.success) setStatus(true)
        },
    })

    const deleteFav = useMutation({
        mutationKey: ['delete-favorite'],
        mutationFn: deleteFavorite,
        onSuccess: (res) => {
            console.log(res)
            if (res.success) setStatus(false)
        },
    })

    const handle = async () => {
        if (status) {
            deleteFav.mutateAsync(productInstanceId)
        } else {
            addFav.mutateAsync(productInstanceId)
        }
    }

    return (
        <button
            type="button"
            aria-label="favorite"
            className={cn(
                'absolute end-2 top-2 z-10 aspect-square w-[2.5em] lg:w-[3me]',
                className
            )}
            {...rest}
        >
            <div
                className="flex aspect-square w-full items-center justify-center rounded-full bg-white"
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
                onClick={handle}
            >
                <Heart
                    color={status ? '#F02D3A' : '#292D32'}
                    variant={status ? 'Bold' : 'Outline'}
                    className="aspect-square w-[1em] lg:w-[1.2em]"
                />
            </div>
        </button>
    )
}

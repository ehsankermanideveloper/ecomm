import React, { useState } from 'react'
import { Button } from '../ui/button'
import { useTranslations } from 'next-intl'
import { useRouter } from '@/navigation'
import { useAppDispatch } from '@/redux/store'
import { useQueryClient } from '@tanstack/react-query'
import { logout } from '@/redux/auth/authSlice'
import { LogoutCurve } from 'iconsax-react'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import useFavorites from '@/queries/wishlists/useFavorites'

export default function LogoutModal() {
    const [loading, setLoading] = useState<boolean>(false)
    const t = useTranslations()
    const { hideModal } = useShowModal()
    const router = useRouter()
    const dispatch = useAppDispatch()
    const queryClient = useQueryClient()

    const favorite = useFavorites()

    const handleLogout = () => {
        setLoading(true)
        router.push('/')
        dispatch(logout())
            .then(() => {
                favorite.refetch()
                queryClient.removeQueries({
                    queryKey: ['userData'],
                })

                hideModal()
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <div className="flex max-w-[700px] flex-col items-start gap-6 p-10 lg:p-5">
            <div className="flex h-12 w-12 flex-row items-center justify-center rounded-full bg-error-50 text-error-600">
                <LogoutCurve className="h-9 w-9 rounded-full bg-error-100 p-1" />
            </div>
            <p className="text-xl font-semibold text-grayscale-950">
                {t('logout')}
            </p>
            <p className="text-lg font-light text-grayscale-700">
                {t('logout-message')}
            </p>
            <section className="flex flex-row items-center justify-start gap-6">
                <Button onClick={hideModal} variant={'outline'}>
                    {t('cancel')}
                </Button>
                <Button
                    loading={loading}
                    disabled={loading}
                    type="button"
                    className="flex w-40 items-center justify-center rounded-lg bg-error-500 text-white"
                    onClick={handleLogout}
                >
                    {t('logout')}
                </Button>
            </section>
        </div>
    )
}

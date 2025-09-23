import { LogoutCurve } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import LogoutModal from './LogoutModal'
import { Button } from '../ui/button'
import useFavorites from '@/queries/wishlists/useFavorites'
import { useAppDispatch } from '@/redux/store'
import { usePathname, useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { logout } from '@/redux/auth/authSlice'
import useLoading from '@/hooks/useLoading'
import { protectedRoutes } from '@/config'

export default function Logout() {
    const { setLoading } = useLoading()
    const t = useTranslations()

    const { setModal } = useShowModal()
    const pathname = usePathname()

    const { hideModal } = useShowModal()
    const router = useRouter()
    const dispatch = useAppDispatch()
    const queryClient = useQueryClient()

    const favorite = useFavorites()

    const needsAuth = protectedRoutes.some((item)=>pathname.includes(item))
      

    const handleLogout = () => {
        hideModal()
        setLoading(true)
        if (needsAuth) router.push('/')
        dispatch(logout())
            .then(() => {
                favorite.refetch()
                queryClient.removeQueries({
                    queryKey: ['userData'],
                })
            })
            .finally(() => setLoading(false))
    }

    return (
        <Button
            variant="ghost"
            onClick={() =>
                setModal(
                    <LogoutModal logout={handleLogout} onClose={hideModal} />
                )
            }
            type="button"
            className={`flex w-full flex-row items-center justify-start gap-1 bg-white text-[#3d3d3d] hover:bg-gradient-to-r`}
        >
            <LogoutCurve
                size="1.5rem"
                variant="Outline"
                className="rotate-180 rtl:rotate-0"
            />
            {t('logout')}
        </Button>
    )
}

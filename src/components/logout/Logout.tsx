import { LogoutCurve } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import LogoutModal from './LogoutModal'
import { Button } from '../ui/button'
import useFavorites from '@/queries/wishlists/useFavorites'
import { useAppDispatch } from '@/redux/store'
import { useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { logout } from '@/redux/auth/authSlice'

export default function Logout() {
    const t = useTranslations()

    const { setModal } = useShowModal()

    const { hideModal } = useShowModal()
    const router = useRouter()
    const dispatch = useAppDispatch()
    const queryClient = useQueryClient()

    const favorite = useFavorites()

    const handleLogout = () => {
        hideModal()
        router.push('/')
        dispatch(logout()).then(() => {
            favorite.refetch()
            queryClient.removeQueries({
                queryKey: ['userData'],
            })
        })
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

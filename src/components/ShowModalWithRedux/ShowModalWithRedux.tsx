'use client'
import {
    hideModal,
    ModalState,
    selectModalState,
} from '@/redux/modal/modalSlice'
import type { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CustomModal from '../modals/CustomModal'
import { AuthModal } from '../auth/AuthModal'
import LogoutModal from '../logout/LogoutModal'
import useShowModal from './useShowModal'
import useLoading from '@/hooks/useLoading'
import { logout } from '@/redux/auth/authSlice'
import { usePathname, useRouter } from 'next/navigation'
import { useAppDispatch } from '@/redux/store'
import { useQueryClient } from '@tanstack/react-query'
import useFavorites from '@/queries/wishlists/useFavorites'
import { protectedRoutes } from '@/config'

interface ShowModalWithReduxProps {}

const ShowModalComponent = ({
    component,
}: {
    component: ModalState['component']
}) => {
    const { hideModal } = useShowModal()
    const pathname = usePathname()
    const { setLoading } = useLoading()
    const router = useRouter()
    const dispatch = useAppDispatch()
    const queryClient = useQueryClient()

    const favorite = useFavorites()

    const needsAuth = protectedRoutes.some((item) => pathname.includes(item))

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

    switch (component) {
        case 'auth':
            return <AuthModal onClose={hideModal} />
        case 'logout':
            return <LogoutModal onClose={hideModal} logout={handleLogout} />

        default:
            break
    }
}

const ShowModalWithRedux: FC<ShowModalWithReduxProps> = ({}) => {
    const { component, isVisible, onCloseRedirectUrl } =
        useSelector(selectModalState)
    const dispatch = useDispatch()

    const handleClose = () => {
        dispatch(hideModal())
    }

    if (component && isVisible)
        return (
            <CustomModal
                className="z-[61] h-full w-full p-0 lg:h-fit lg:w-fit"
                modalName=""
                trigger={''}
                onCloseUrl={onCloseRedirectUrl}
                open={isVisible}
                component={<ShowModalComponent component={component} />}
                onClose={handleClose}
            />
        )
    return null
}
export default ShowModalWithRedux

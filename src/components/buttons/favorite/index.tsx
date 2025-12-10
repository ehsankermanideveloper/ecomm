'use client'
import {
    hideModal,
    ModalState,
    selectModalState,
} from '@/redux/modal/modalSlice'
import type { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { protectedRoutes } from '@/config'
import useUserData from '@/queries/user/useUserData'
import useFavorites from '@/queries/wishlists/useFavorites'
import { usePathname, useRouter } from 'next/navigation'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { AuthModal } from '@/components/auth/AuthModal'
import LogoutModal from '@/components/logout/LogoutModal'
import CustomModal from '@/components/modals/CustomModal'

interface ShowModalWithReduxProps {}

const ShowModalComponent = ({
    component,
}: {
    component: ModalState['component']
}) => {
    const { hideModal } = useShowModal()
    const pathname = usePathname()

    const favorite = useFavorites()

    const router = useRouter()
    const { logoutUser } = useUserData()

    const needsAuth = protectedRoutes.some((item) => pathname.includes(item))

    const handleLogout = async () => {
        hideModal()

        if (needsAuth) router.push('/')
        await logoutUser()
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

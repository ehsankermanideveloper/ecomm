import React from 'react'
import Modal2 from '../modals/modal2'
import { LogoutCurve } from 'iconsax-react'
import { logout } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useRouter } from '@/navigation'
import { Button } from '../ui/button'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import LogoutModal from './LogoutModal'

export default function Logout() {
    const t = useTranslations()

    const { setModal } = useShowModal()

    return (
        <button
            onClick={() => setModal(<LogoutModal />)}
            type="button"
            className={`flex w-full items-center gap-1 bg-white px-4 py-4 text-[#3d3d3d] hover:bg-gradient-to-r lg:rounded-xl lg:py-3`}
        >
            <LogoutCurve
                size="1.5rem"
                variant="Outline"
                className="rotate-180 rtl:rotate-0"
            />
            {t('logout')}
        </button>
    )
}

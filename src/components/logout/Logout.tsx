import { LogoutCurve } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { Button } from '../ui/button'

export default function Logout() {
    const t = useTranslations()

    const { setModal } = useShowModal()

    return (
        <Button
            variant="ghost"
            onClick={() => setModal('logout')}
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

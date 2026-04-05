import { LogoutCurve } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { Button } from '../ui/button'
import { ReactNode } from 'react'

export default function Logout({ trigger }: { trigger?: ReactNode }) {
    const t = useTranslations()

    const { setModal } = useShowModal()

    return (
        <Button
            variant="ghost"
            onClick={() => setModal('logout')}
            type="button"
            className={trigger?`p-0`:`flex w-full flex-row items-center justify-start gap-1 bg-white text-[#3d3d3d] hover:bg-gradient-to-r`}
        >
            {trigger ?? (
                <>
                    <LogoutCurve
                        size="1.5rem"
                        variant="Outline"
                        className="rotate-180 rtl:rotate-0"
                    />
                    {t('logout')}
                </>
            )}
        </Button>
    )
}

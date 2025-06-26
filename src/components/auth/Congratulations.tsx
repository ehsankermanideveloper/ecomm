import { TickCircle } from 'iconsax-react'
import type { FC } from 'react'
import TitlePage from './components/TitlePage'
import Description from './components/Description'
import { Button } from '../ui/button'
import useParams from './hooks/useParams'
import { FormType } from './AuthModal'
import { useTranslations } from 'next-intl'
import useShowModal from '../ShowModalWithRedux/useShowModal'

interface CongratulationsProps {
    onClose?: () => void
}

const Congratulations: FC<CongratulationsProps> = ({ onClose }) => {
    const { setParamsFn, clearParams } = useParams()
    const { hideModal } = useShowModal()
    const t = useTranslations()
    return (
        <div className="flex flex-col items-center justify-center gap-6">
            <TickCircle className="h-20 w-20 text-success-600" />
            <div className="flex flex-col justify-start gap-1">
                <TitlePage title={t('Congratulations')} />
                <Description
                    className="w-full"
                    description={t(
                        'Your-account-has-been-successfully-created!-Start-enjoying-the-ultimate-shopping-experience-with-4Sough-where-exclusive-deals-and-a-shopping-await'
                    )}
                />
            </div>
            <Button
                onClick={() => {
                    hideModal()
                    clearParams()
                }}
                variant={'default'}
                className="w-full"
            >
                {t('Go-to-Home-Page')}
            </Button>
            <Button
                variant={'ghost'}
                className="text-primary-600 underline"
                onClick={() =>
                    setParamsFn({
                        formType: FormType.setPassword,
                    })
                }
            >
                {t('Set-a-Password')}
            </Button>
        </div>
    )
}
export default Congratulations

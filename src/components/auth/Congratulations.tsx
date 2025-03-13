import { TickCircle } from 'iconsax-react'
import type { FC } from 'react'
import TitlePage from './components/TitlePage'
import Description from './components/Description'
import { Button } from '../ui/button'
import useParams from './hooks/useParams'
import { FormType } from './AuthModal'

interface CongratulationsProps {
    onClose?: () => void
}

const Congratulations: FC<CongratulationsProps> = ({ onClose }) => {
    const { setParamsFn } = useParams()
    return (
        <div className="flex flex-col items-center justify-center gap-6">
            <TickCircle className="h-20 w-20 text-success-600" />
            <TitlePage title="Congratulations" />
            <Description
                className="w-full"
                description="Your account has been successfully created! Start enjoying the ultimate shopping experience with 4Sough, where exclusive deals and a seamless shopping journey await you. "
            />
            <Button onClick={onClose} variant={'default'} className="w-full">
                Go to Home Page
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
                Set a Password
            </Button>
        </div>
    )
}
export default Congratulations

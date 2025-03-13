import { cn } from '@/lib/utils'
import type { FC } from 'react'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import { useSendOTP } from '@/queries/auth'

interface AddEmailAddressProps {
    className?: string
    onClose?: () => void
}


const AddEmailAddress: FC<AddEmailAddressProps> = ({ className, onClose }) => {


 const {
    data: sendCodeResult,
    isPending: sendingCode,
    mutate: sendCode,
} = useSendOTP()




    return (
        <form
            className={cn(
                'flex flex-col items-center justify-start gap-6 h-full',
                className
            )}
        >
            <div>
                <TitlePage
                    title="Add an Email Address"
                    className="flex w-full flex-row items-start justify-start"
                />
                <Description
                    className="w-full"
                    description="To enhance your account security, add an email address as well."
                />
            </div>
            <InputWithActionButton
                label="Email Address"
                placeholder="test@mail.com"
            />

            <Description description="Add an email address will enhance your account security and you can also received security notification via email. You can also use your email address to sign in to your account via OTP." />
            <Button variant={'default'} className="w-full">
                Add Email Address
            </Button>
            <div className='flex flex-row justify-center w-full items-center gap-1'>
                <Description description="Don’t have an email address?"/>
                <span
                    className="text-primary-600 underline font-semibold cursor-pointer"
                    onClick={onClose}
                >
                    Skip
                </span>
            </div>
        </form>
    )
}
export default AddEmailAddress

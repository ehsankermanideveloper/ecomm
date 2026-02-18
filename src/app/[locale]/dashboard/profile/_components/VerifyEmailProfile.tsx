import GetVerificationCodeForm from '@/app/[locale]/dashboard/profile/_components/editPhoneNumber/GetVerificationCodeForm'
import Modal2 from '@/components/modals/modal2'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import useQueryParamsNoReload from '@/hooks/useQueryParams'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import { useSendOTP } from '@/queries/auth'
import useUserData from '@/queries/user/useUserData'
import { Edit2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

interface IVerifyEmail {
    className?: string
}

export const VerifyEmailProfile: FC<IVerifyEmail> = ({ className }) => {
    const router = useRouter()
    const t = useTranslations()
    const { setParam } = useQueryParamsNoReload()

    const [ttl, setTtl] = useState<number>(0)
    const [isOTP, setIsOTP] = useState<boolean>(false)
    const requestCode = useSendOTP()
    const { userData } = useUserData()

    const handleVerify = () => {
        if (userData?.email)
            requestCode.mutateAsync(
                {
                    emailOrPhoneNumber: userData.email,
                },
                {
                    onSuccess: ({ success, result }) => {
                        if (success && result) {
                            const PhoneNumber = {
                                name: 'PhoneNumber',
                                value: userData.email,
                            }
                            setTtl(result.ttl)
                            setParam([PhoneNumber])

                            setIsOTP(true)
                        }
                    },
                }
            )
    }

    const onCloseModal = () => {
        router.push(
            {
                pathname: '/dashboard/profile',
            },
            { scroll: false }
        )
    }
    return (
        <div className={cn('', className)}>
            <Modal2
                open={isOTP}
                onClose={onCloseModal}
                className="z-[999] h-auto w-full max-lg:items-center lg:max-w-sm"
                component={<GetVerificationCodeForm ttl={ttl} />}
                trigger={
                    <Button
                        type="button"
                        className={cn(
                            'ms-2',
                            'h-auto rounded-full border border-yellow-500 bg-yellow-50 px-2 py-1 text-xs text-yellow-500'
                        )}
                        onClick={handleVerify}
                    >
                        {t('pending')}
                    </Button>
                }
                modalName={
                    <div className="-mt-4 flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100">
                        <Edit2 size="20" className="text-primary-500" />
                    </div>
                }
            />
        </div>
    )
}

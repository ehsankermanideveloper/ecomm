'use client'
import { Bag2, Notification, ProfileCircle, TaskSquare } from 'iconsax-react'

import { useRouter } from '@/navigation'

import showUserName from '@/lib/showUserName'
import useUserData from '@/queries/user/useUserData'
import { logout } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useParams as nextUseParams } from 'next/navigation'
import { type FC } from 'react'
import { AuthModal } from '../auth/AuthModal'
import PopoverCustom from '../popover'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { Button } from '../ui/button'
import { PopoverContent, PopoverTrigger } from '../ui/popover'
import Logout from '../logout/Logout'

interface AccountHeaderProps {}

const AccountHeader: FC<AccountHeaderProps> = ({}) => {
    const { locale } = nextUseParams()

    const router = useRouter()
    const { hideModal, setModal } = useShowModal()

    const { userData, user, status } = useUserData()

    const dispatch = useAppDispatch()
    const queryClient = useQueryClient()

    // useEffect(() => {
    //     dispatch(getUser())
    // }, [])

    const t = useTranslations()

    const handleLogout = async () => {
        dispatch(logout()).then(() => {
            queryClient.removeQueries({
                queryKey: ['userData'],
            })
            router.push('/')
        })
    }
    if (status === 'loading')
        return (
            <Button
                loading
                variant={'ghost'}
                className="min-w-36 hover:bg-transparent"
            ></Button>
        )
    return userData ? (
        <PopoverCustom>
            <PopoverTrigger className="flex items-center gap-2 bg-transparent ps-0 text-base-black hover:bg-transparent data-[state=open]:bg-transparent">
                <ProfileCircle size="1.5rem" />
                <span className="w-[10ch] truncate text-start text-base font-medium">
                    {showUserName({ user })}
                </span>
            </PopoverTrigger>

            <PopoverContent className="overflow-hidden rounded-[0.5rem] p-0">
                <div className="flex w-full items-center justify-between px-[1rem] py-[0.5625rem]">
                    <div className="flex items-center justify-start gap-1">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
                            <svg
                                className="h-6 w-6"
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                            >
                                <path
                                    d="M13.3332 14C13.3332 13.0696 13.3332 12.6044 13.2183 12.2259C12.9598 11.3736 12.2929 10.7067 11.4406 10.4482C11.0621 10.3333 10.5969 10.3333 9.6665 10.3333H6.33317C5.4028 10.3333 4.93761 10.3333 4.55908 10.4482C3.70681 10.7067 3.03986 11.3736 2.78133 12.2259C2.6665 12.6044 2.6665 13.0696 2.6665 14M10.9998 5C10.9998 6.65685 9.65669 8 7.99984 8C6.34298 8 4.99984 6.65685 4.99984 5C4.99984 3.34315 6.34298 2 7.99984 2C9.65669 2 10.9998 3.34315 10.9998 5Z"
                                    stroke="#070707"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </span>

                        <span className="text-sm font-semibold text-[#070707]">
                            {showUserName({ user })}
                        </span>
                    </div>
                </div>
                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                <ul className="flex h-auto w-full flex-col gap-0 overflow-hidden rounded-2xl bg-[#fff] p-1">
                    <li className="flex w-full items-center justify-between px-[0.625rem] py-[0.5625rem] hover:bg-primary-50">
                        <Link
                            href={`/${locale}/dashboard/profile`}
                            className="flex items-center justify-start gap-1"
                        >
                            <svg
                                className="h-4 w-4"
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                            >
                                <path
                                    d="M13.3332 14C13.3332 13.0696 13.3332 12.6044 13.2183 12.2259C12.9598 11.3736 12.2929 10.7067 11.4406 10.4482C11.0621 10.3333 10.5969 10.3333 9.6665 10.3333H6.33317C5.4028 10.3333 4.93761 10.3333 4.55908 10.4482C3.70681 10.7067 3.03986 11.3736 2.78133 12.2259C2.6665 12.6044 2.6665 13.0696 2.6665 14M10.9998 5C10.9998 6.65685 9.65669 8 7.99984 8C6.34298 8 4.99984 6.65685 4.99984 5C4.99984 3.34315 6.34298 2 7.99984 2C9.65669 2 10.9998 3.34315 10.9998 5Z"
                                    stroke="#070707"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span className="text-sm font-medium text-[#070707]">
                                {t('profile')}
                            </span>
                        </Link>
                    </li>
                    <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem] hover:bg-primary-50">
                        <Link
                            href={`/${locale}/dashboard/order`}
                            className="flex flex-row items-center justify-start gap-1"
                        >
                            <Bag2 className="h-4 w-4 font-normal text-[#070707]" />

                            <span>{t('orders')}</span>
                        </Link>
                    </li>
                    <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem] hover:bg-primary-50">
                        <Link
                            href={`/${locale}/dashboard/notifications`}
                            className="flex flex-row items-center justify-start gap-1"
                        >
                            <Notification className="h-4 w-4 font-normal text-[#070707]" />

                            <span>{t('notifications')}</span>
                        </Link>
                    </li>

                    <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem] hover:bg-primary-50">
                        <Link
                            href={`/${locale}/dashboard/tickets`}
                            className="flex flex-row items-center justify-start gap-1"
                        >
                            <TaskSquare className="h-4 w-4 font-normal text-[#070707]" />

                            <span>{t('tickets')}</span>
                        </Link>
                    </li>
                </ul>
                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />

                <div className="flex w-full cursor-pointer flex-row items-center justify-between p-1">
                    <Logout />
                </div>
            </PopoverContent>
        </PopoverCustom>
    ) : (
        <Button
            variant={'ghost'}
            className="flex flex-row items-center gap-2 bg-primary-50 font-medium text-primary-600"
            onClick={() => setModal('auth')}
        >
            {/* <ProfileCircle size="1.5rem" /> */}
            {t('sign-in')}
        </Button>
    )
}
export default AccountHeader

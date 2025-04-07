'use client'
import { Bag2, Notification, ProfileCircle, TaskSquare } from 'iconsax-react'

import { useRouter } from '@/navigation'

import useDir from '@/hooks/useDir'
import showUserName from '@/lib/showUserName'
import useUserData from '@/queries/user/useUserData'
import { getUser, logout } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useParams as nextUseParams } from 'next/navigation'
import { useEffect, type FC } from 'react'
import { AuthModal } from '../auth/AuthModal'
import CustomModal from '../modals/CustomModal'
import PopoverCustom from '../popover'
import { Button } from '../ui/button'
import { PopoverContent, PopoverTrigger } from '../ui/popover'
import useParams from '../auth/hooks/useParams'
import useShowModal from '../ShowModalWithRedux/useShowModal'

interface AccountHeaderProps {}

const AccountHeader: FC<AccountHeaderProps> = ({}) => {
    const { locale } = nextUseParams()
    const { clearParams } = useParams()
    const router = useRouter()

    const { userData, user } = useUserData()

    const dispatch = useAppDispatch()
    const queryClient = useQueryClient()
    const dir = useDir()

    useEffect(() => {
        dispatch(getUser())
    }, [])

    const t = useTranslations()

    const handleLogout = async () => {
        dispatch(logout()).then(() => {
            queryClient.removeQueries({
                queryKey: ['userData'],
            })
            router.push('/')
        })
    }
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
                    <button
                        type="button"
                        className="flex w-full flex-row items-center justify-start gap-1 px-3 py-2 hover:bg-primary-50"
                        onClick={handleLogout}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                        >
                            <path
                                d="M10.6667 11.3333L14 8M14 8L10.6667 4.66667M14 8H6M6 2H5.2C4.0799 2 3.51984 2 3.09202 2.21799C2.7157 2.40973 2.40973 2.71569 2.21799 3.09202C2 3.51984 2 4.07989 2 5.2V10.8C2 11.9201 2 12.4802 2.21799 12.908C2.40973 13.2843 2.71569 13.5903 3.09202 13.782C3.51984 14 4.0799 14 5.2 14H6"
                                stroke="#070707"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>

                        {t('logout')}
                    </button>
                </div>
            </PopoverContent>
        </PopoverCustom>
    ) : (
        <CustomModal
            trigger={
                <Button className="flex flex-row items-center gap-2 bg-transparent ps-0 font-medium text-primary-600">
                    <ProfileCircle size="1.5rem" />
                    <span className="underline underline-offset-4">
                        {t('sign-in')}
                    </span>
                </Button>
            }
            component={(props) => <AuthModal onClose={props.handleClose} />}
            modalName=""
            className="h-full w-full p-0 lg:h-fit lg:w-fit"
            onClose={clearParams}
        />
    )
}
export default AccountHeader

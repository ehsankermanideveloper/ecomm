'use client'
import {
    Bag2,
    ClipboardText,
    MagicStar,
    Medal,
    Messages2,
    Notification,
    ProfileCircle,
    TaskSquare,
} from 'iconsax-react'

import { useEffect, type FC } from 'react'
import { Badge } from '../ui/badge'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '../ui/navigation-right-menu'
import { Link } from '@/navigation'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { logout, selectAuth, getUser } from '@/redux/auth/authSlice'
import { useQueryClient } from '@tanstack/react-query'
import { useUserData } from '@/queries/user/getuserData'

interface AccountHeaderProps {}

const AccountHeader: FC<AccountHeaderProps> = ({}) => {
    const dispatch = useAppDispatch()
    const { userData, refetchUserData } = useUserData()
    const user = userData

    const queryClient = useQueryClient()

    const handleLogout = async () => {
        await dispatch(logout())
        refetchUserData()
        queryClient.removeQueries({
            queryKey: ['get-favorite'],
            type: 'active',
        })
    }

    useEffect(() => {
        dispatch(getUser())
        refetchUserData()
    }, [dispatch])

    if (user)
        return (
            <div className="z-30">
                <NavigationMenu className="bg-transparent">
                    <NavigationMenuList>
                        <NavigationMenuItem className="bg-transparent">
                            <NavigationMenuTrigger className="flex flex-row items-start gap-2 bg-transparent pl-0">
                                <ProfileCircle size="1.5rem" color="#070707" />
                                <span className="flex flex-col items-start gap-2 text-sm font-normal">
                                    Account
                                    <span className="w-[10ch] truncate text-base font-semibold">
                                        {user?.email ?? user?.phone}
                                    </span>
                                </span>
                            </NavigationMenuTrigger>

                            <NavigationMenuContent className="overflow-hidden rounded-[0.5rem] p-0">
                                <div className="flex w-full flex-row items-center justify-between px-[1rem] py-[0.5625rem]">
                                    <div className="flex flex-row items-center justify-start gap-1">
                                        <span className="flex h-10 w-10 flex-row items-center justify-center rounded-full bg-[#c4def9]">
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
                                            {user?.email ??
                                                user?.phone}
                                        </span>
                                    </div>
                                </div>
                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                <ul className="flex h-auto w-60 flex-col gap-0 overflow-hidden rounded-2xl bg-[#fff] p-1">
                                    <Link href={'/dashboard/profile'}>
                                        <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem]">
                                            <div className="flex flex-row items-center justify-start gap-1">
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
                                                    Profile
                                                </span>
                                            </div>
                                        </li>
                                    </Link>
                                    {/* <Link href={'#'} className="opacity-30">
                                        <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem]">
                                            <div className="flex flex-row items-center justify-start gap-1">
                                                <Medal className="h-4 w-4 font-normal text-[#070707]" />

                                                <span>E-Comme Club</span>
                                            </div>
                                            <span className="text-xs font-normal text-[#070707]">
                                                2 Point
                                            </span>
                                        </li>
                                    </Link> */}
                                    {/* <Link href={'#'} className="opacity-30">
                                        <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem]">
                                            <div className="flex flex-row items-center justify-start gap-1">
                                                <MagicStar className="h-4 w-4 font-normal text-[#070707]" />

                                                <span>E-Comme Plus</span>
                                            </div>
                                            <span className="text-xs font-semibold text-[#3570DB]">
                                                Buy
                                            </span>
                                        </li>
                                    </Link> */}
                                    <Link href={'/dashboard/order'}>
                                        <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem]">
                                            <div className="flex flex-row items-center justify-start gap-1">
                                                <Bag2 className="h-4 w-4 font-normal text-[#070707]" />

                                                <span>Orders</span>
                                            </div>
                                        </li>
                                    </Link>
                                    <Link href={'/dashboard/notifications'}>
                                        <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem]">
                                            <div className="flex flex-row items-center justify-start gap-1">
                                                <Notification className="h-4 w-4 font-normal text-[#070707]" />

                                                <span>Notifications</span>
                                            </div>
                                        </li>
                                    </Link>

                                    {/* <Link href={'#'} className="opacity-30">
                                        <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem]">
                                            <div className="flex flex-row items-center justify-start gap-1">
                                                <ClipboardText className="h-4 w-4 font-normal text-[#070707]" />

                                                <span>Lists</span>
                                            </div>
                                        </li>
                                    </Link> */}
                                    {/* <Link
                                        href={'/dashboard/reviews'}
                                        className="opacity-30"
                                    >
                                        <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem]">
                                            <div className="flex flex-row items-center justify-start gap-1">
                                                <Messages2 className="h-4 w-4 font-normal text-[#070707]" />

                                                <span>Reviews</span>
                                            </div>
                                        </li>
                                    </Link> */}
                                    <Link
                                        href={'/dashboard/tickets'}
                                        className=""
                                    >
                                        <li className="flex w-full flex-row items-center justify-between px-[0.625rem] py-[0.5625rem]">
                                            <div className="flex flex-row items-center justify-start gap-1">
                                                <TaskSquare className="h-4 w-4 font-normal text-[#070707]" />

                                                <span>Tickets</span>
                                            </div>
                                            {/* <Badge className="flex h-4 w-4 items-center justify-center bg-[#4a8ce7] p-0 text-[#ffffff]">
                                                2
                                            </Badge> */}
                                        </li>
                                    </Link>
                                </ul>
                                <div className="h-[0.0625rem] w-full bg-[#e7e7e7]" />
                                <div className="flex w-full cursor-pointer flex-row items-center justify-between px-[1rem] py-[0.5625rem]">
                                    <div className="flex flex-row items-center justify-start gap-1">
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

                                        <span onClick={handleLogout}>
                                            Log out
                                        </span>
                                    </div>
                                </div>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
        )

    return (
        <Link href={'/auth'} className="mt-2">
            <div className="flex flex-row items-start gap-2 bg-transparent pl-0">
                <ProfileCircle size="1.5rem" color="#070707" />
                <span className="flex flex-col items-start gap-2 text-sm font-normal">
                    Recorder
                    <span className="text-base font-semibold">Sign in</span>
                </span>
            </div>
        </Link>
    )
}
export default AccountHeader

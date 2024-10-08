'use client'
import { Link } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'
import { Sun1 } from 'iconsax-react'
import EcommPlusLink from './ecommPlusLink'
import SidebarMenu from './menu'
import UserInfo from './userInfo'

export default function DashboardSidebar() {
    const dataUser = useAppSelector(selectAuth)

    const user = dataUser?.user

    return (
        <div className="rounded-2xl bg-white p-6">
            {/* user information */}
            <div className="flex flex-col gap-6">
                <UserInfo user={user?.user} />
                <EcommPlusLink />
            </div>

            <hr className="mt-5" />

            <SidebarMenu />

            {/* <div className="mt-8 rounded-[1.625rem] border border-dashed border-[#9CC9F4] p-2">
                <div className="flex flex-col items-center gap-2 rounded-[1.5rem] bg-gradient-to-r from-[#417FE6] to-[#99B5F3] py-5 text-white">
                    <p className="text-lg font-semibold">E-come Plus</p>
                    <p className="text-xs font-normal">Today off 20.0$</p>
                    <Link
                        href={'/dashboard/ecomm-plus'}
                        className="rounded-md bg-white px-4 py-2 text-[#4A8CE7]"
                    >
                        Join Now
                    </Link>
                </div>
            </div> */}

            {/* switcher theme */}
            <button
                type="button"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#252525] px-4 py-2 text-lg font-medium text-white"
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
            >
                <Sun1 size="1.5rem" variant="Outline" />
                <span>Switch DarkMode</span>
            </button>
        </div>
    )
}

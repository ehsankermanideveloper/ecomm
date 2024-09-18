'use client'
import Image from '@/components/image'
import { Link, usePathname, useRouter } from '@/navigation'
import { logout, selectAuth } from '@/redux/auth/authSlice'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { Edit, LogoutCurve, Sun1 } from 'iconsax-react'
import { menuData } from './data'

export default function DashboardSidebar() {
    const pathname = usePathname()
    const router = useRouter()

    const dispatch = useAppDispatch()
    const { user } = useAppSelector(selectAuth)

    const activeMenuItem = pathname.split('/')[2]

    return (
        <div className="rounded-2xl bg-white p-6">
            {/* user information */}
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-2">
                    <Image
                        src={
                            user?.user.avatarUrl ?? '/images/dashboard/user.jpg'
                        }
                        alt={''}
                        width={48}
                        height={48}
                        className="rounded-full"
                    />
                    <div>
                        <p className="m-0 text-lg font-semibold leading-none text-[#070707]">
                            {user?.user.firstName}
                        </p>
                        <span className="text-xs font-normal text-[#888]">
                            {user?.user.phone}
                        </span>
                    </div>

                    <Link href={'/dashboard/profile'} className="ms-auto">
                        <Edit size="1.5rem" color="#3D3D3D" />
                    </Link>
                </div>
                <Link
                    href={'/dashboard?#'}
                    className="flex items-center justify-between rounded-md bg-gradient-to-r from-[#417FE6] to-[#99B5F3] px-4 py-3 text-white"
                >
                    <span>E-Comme Wallet</span>
                    <span>$0.00</span>
                </Link>
            </div>

            <hr className="mt-5" />

            {/* menu dashboard */}
            <ul className="mt-8 flex flex-col gap-2">
                {/* menuData import from ./data */}
                {menuData?.map(({ icon, name, link }, index) => (
                    <li
                        className={
                            index !== 0 &&
                            index !== 1 &&
                            index !== 2 &&
                            index!==3&&
                            'opacity-30'
                        }
                    >
                        <Link
                            href={link ?? ''}
                            className={`flex items-center gap-1 rounded-xl px-4 py-3 ${link.includes(activeMenuItem) ? 'bg-[#417FE6] text-white' : 'bg-white text-[#3d3d3d]'} hover:bg-gradient-to-r hover:from-[#417FE6] hover:to-[#99B5F3] hover:text-white`}
                        >
                            {icon}
                            {name}

                            {link == '/dashboard/support' && (
                                <div className="ms-auto flex aspect-square w-6 items-center justify-center rounded-full bg-[#DF5D54] text-xs font-semibold text-white">
                                    6
                                </div>
                            )}

                            {link == '/dashboard/payment' && (
                                <div className="ms-auto flex aspect-square w-6 items-center justify-center rounded-full bg-[#4A8CE7] text-xs font-semibold text-white">
                                    1
                                </div>
                            )}
                        </Link>
                    </li>
                ))}

                {/* logout button */}
                <li>
                    <button
                        type="button"
                        className={`flex w-full items-center gap-1 rounded-xl bg-white px-4 py-3 text-[#3d3d3d] hover:bg-gradient-to-r hover:from-[#417FE6] hover:to-[#99B5F3] hover:text-white`}
                        onClick={() => {
                            dispatch(logout()).then(() => {
                                router.push('/')
                            })
                        }}
                    >
                        <LogoutCurve
                            size="1.5rem"
                            variant="Outline"
                            className="rotate-180"
                        />
                        LogOut
                    </button>
                </li>
            </ul>

            <div className="mt-8 rounded-[1.625rem] border border-dashed border-[#9CC9F4] p-2">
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
            </div>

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

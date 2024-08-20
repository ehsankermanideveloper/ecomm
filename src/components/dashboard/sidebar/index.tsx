'use client'
import Image from '@/components/image'
import { Link, usePathname, useRouter } from '@/navigation'
import { LogoutCurve } from 'iconsax-react'
import { menuData } from './data'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { selectAuth, logout } from '@/redux/auth/authSlice'

export default function DashboardSidebar() {
    const pathname = usePathname()
    const router = useRouter()

    const dispatch = useAppDispatch()
    const { user } = useAppSelector(selectAuth)

    return (
        <div className="rounded-2xl bg-white p-6">
            {/* user information */}
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-2">
                    <Image
                        src={
                            user?.user.avatarUrl ?? '/images/dashboard/user.png'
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
                {menuData?.map(({ icon, name, link }) => (
                    <li>
                        <Link
                            href={link ?? ''}
                            className={`flex items-center gap-1 rounded-xl px-4 py-3 ${pathname === link ? 'bg-primary text-white' : 'bg-white text-[#3d3d3d]'} hover:bg-gradient-to-r hover:from-[#417FE6] hover:to-[#99B5F3] hover:text-white`}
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
                            size={24}
                            variant="Outline"
                            className="rotate-180"
                        />
                        LogOut
                    </button>
                </li>
            </ul>
        </div>
    )
}

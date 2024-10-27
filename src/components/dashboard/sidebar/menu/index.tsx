'use client'
import React from 'react'
import { menuData } from '../data'
import { Link, usePathname, useRouter } from '@/navigation'
import { ArrowRight2, LogoutCurve } from 'iconsax-react'
import useUserData from '@/queries/auth/useUserData'
import { useAppDispatch } from '@/redux/store'
import { logout } from '@/redux/auth/authSlice'

export default function SidebarMenu() {
    const router = useRouter()
    const pathname = usePathname()
    const activeMenuItem = pathname.split('/')[2]
    const {user: userData } = useUserData()
    const dispatch = useAppDispatch()

    return (
        <ul className="flex flex-col lg:mt-8 lg:gap-2">
            {/* menuData import from ./data */}
            {menuData?.map(({ icon, name, link }) => (
                <li key={`${name + link}`}>
                    <Link
                        href={link ?? ''}
                        className={`group flex items-center gap-1 px-4 lg:rounded-xl lg:py-3 ${link.includes(activeMenuItem) ? 'bg-[#417FE6] text-white' : 'bg-white text-[#3d3d3d]'} hover:bg-gradient-to-r hover:from-[#417FE6] hover:to-[#99B5F3] hover:text-white ${link === '/dashboard' ? 'hidden lg:flex' : ''}`}
                    >
                        {icon}
                        <div className="flex flex-1 items-center border-b py-4 group-hover:border-transparent lg:border-0 lg:py-0">
                            <span className="me-auto">{name}</span>

                            {link == '/dashboard/notifications' && (
                                <div className="ms-auto flex aspect-square w-6 items-center justify-center rounded-full bg-white text-xs font-semibold text-primary-500">
                                    {userData?.notification?.count}
                                </div>
                            )}

                            {link == '/dashboard/payment' && (
                                <div className="flex aspect-square w-6 items-center justify-center rounded-full bg-[#4A8CE7] text-xs font-semibold text-white">
                                    1
                                </div>
                            )}

                            <ArrowRight2 size={16} className="lg:hidden" />
                        </div>
                    </Link>
                </li>
            ))}

            {/* logout button */}
            <li>
                <button
                    type="button"
                    className={`flex w-full items-center gap-1 bg-white px-4 py-4 text-[#3d3d3d] hover:bg-gradient-to-r hover:from-[#417FE6] hover:to-[#99B5F3] hover:text-white lg:rounded-xl lg:py-3`}
                    onClick={() => {
                        dispatch(logout()).then(() => {
                            router.push('/')
                        })
                        router.push('/')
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
    )
}

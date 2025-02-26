'use client'
import React, { useEffect, useState } from 'react'
import { menuData, menuData_fa, menuData_ps } from '../data'
import { Link, usePathname, useRouter } from '@/navigation'
import { ArrowLeft2, ArrowRight2, LogoutCurve } from 'iconsax-react'
import { useAppDispatch } from '@/redux/store'
import { logout } from '@/redux/auth/authSlice'
import { useQueryClient } from '@tanstack/react-query'
import useLocale from '@/hooks/useLocale'
import { useTranslations } from 'next-intl'
import { Menu } from '../type'
import { InitUserDataType } from '@/_types/user'

type Props = { userData: InitUserDataType | null }

export default function SidebarMenu({ userData }: Props) {
    const t = useTranslations()
    const router = useRouter()
    const pathname = usePathname()
    const dispatch = useAppDispatch()
    const queryClient = useQueryClient()
    const { locale } = useLocale()

    const [menu, setMenu] = useState<Menu[]>([])

    useEffect(() => {
        switch (locale?.localeCode) {
            case 'fa-AF':
                setMenu(menuData_fa)
                break
            case 'ps':
                setMenu(menuData_ps)
                break
            case 'en':
                setMenu(menuData)
                break
        }
    }, [locale])

    return (
        <ul className="flex flex-col lg:mt-8 lg:gap-2">
            {menu?.map(({ icon, name, link }) => (
                <li key={`${name + link}`}>
                    <Link
                        //@ts-ignore
                        href={link ?? ''}
                        className={`group flex items-center gap-1 px-4 lg:rounded-xl lg:py-3 ${pathname === link ? 'bg-[#417FE6] text-white' : 'bg-white text-[#3d3d3d]'} hover:bg-gradient-to-r hover:from-[#417FE6] hover:to-[#99B5F3] hover:text-white ${link === '/dashboard' ? 'hidden lg:flex' : ''}`}
                    >
                        {icon}
                        <div className="flex flex-1 items-center border-b py-4 group-hover:border-transparent lg:border-0 lg:py-0">
                            <span className="me-auto">{name}</span>

                            {link === '/dashboard/notifications' && (
                                <div className="ms-auto flex aspect-square w-6 items-center justify-center rounded-full bg-white text-xs font-semibold text-primary-500">
                                    {userData?.notification?.count || 0}
                                </div>
                            )}

                            {link === '/dashboard/payment' && (
                                <div className="flex aspect-square w-6 items-center justify-center rounded-full bg-[#4A8CE7] text-xs font-semibold text-white">
                                    1
                                </div>
                            )}
                            {locale?.localeCode === 'en' ? (
                                <ArrowRight2 size={16} className="lg:hidden" />
                            ) : (
                                <ArrowLeft2 size={16} className="lg:hidden" />
                            )}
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
                            queryClient.removeQueries({
                                queryKey: ['userData'],
                            })
                            router.push('/')
                        })
                    }}
                >
                    <LogoutCurve
                        size="1.5rem"
                        variant="Outline"
                        className="rotate-180 rtl:rotate-0"
                    />
                    {t('logout')}
                </button>
            </li>
        </ul>
    )
}

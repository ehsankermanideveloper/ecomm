'use client'
import { InitUserDataType } from '@/_types/user'
import Logout from '@/components/logout/Logout'
import useLocale from '@/hooks/useLocale'
import { Link, usePathname } from '@/navigation'
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import { useEffect, useState } from 'react'
import { menuData, menuData_fa, menuData_ps } from '../data'
import { Menu } from '../type'

type Props = { userData: InitUserDataType | null }

export default function SidebarMenu({ userData }: Props) {
    const pathname = usePathname()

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
                        className={`group flex items-center gap-1 px-4 lg:rounded-xl lg:py-3 ${pathname.includes(link) ? 'bg-[#417FE6] text-white' : 'bg-white text-[#3d3d3d]'} hover:bg-gradient-to-r hover:from-[#417FE6] hover:to-[#99B5F3] hover:text-white ${link === '/dashboard'||link === '/dashboard/overview' ? 'hidden lg:flex' : ''}`}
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
                                <div className="flex aspect-square w-6 items-center justify-center rounded-full bg-primary-600 text-xs font-semibold text-white">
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
                <Logout />
            </li>
        </ul>
    )
}

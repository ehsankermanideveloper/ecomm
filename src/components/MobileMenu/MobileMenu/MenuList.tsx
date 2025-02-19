'use client'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/SelectInput'
import SelectLanguage from '@/components/selectLanguage'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'

import { logout, selectAuth } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useQueryClient } from '@tanstack/react-query'
import { Add } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import type { FC, ReactNode } from 'react'
import { shallowEqual, useSelector } from 'react-redux'

interface MenuListProps {
    open: boolean
    onClose?: () => void
}

const MenuList: FC<MenuListProps> = ({ open, onClose }) => {
    const data = useSelector(selectAuth, shallowEqual)
    const userData = data?.user?.user

    const dispatch = useAppDispatch()
    const queryClient = useQueryClient()
    const t = useTranslations()

    const account = useTranslations('footer.account')
    const company = useTranslations('footer.company')

    const handleLogout = async () => {
        await dispatch(logout())
        queryClient.removeQueries({ queryKey: ['userData'] })
        window.location.reload()
    }

    const HeaderInfo = () => {
        return (
            <li className="flex flex-row justify-start gap-4 rounded-2xl bg-primary-50 p-6">
                <Image
                    className="h-16 w-16"
                    height={64}
                    priority={false}
                    width={64}
                    alt="user"
                    src={'/images/icons/user.svg'}
                />
                <div className="flex flex-col items-start justify-around">
                    {userData ? (
                        <>
                            <span className="text-xl text-gray-950">
                                {userData.firstName} {userData.lastName}
                            </span>
                            <span className="text-base text-grayscale-600">
                                {userData.email ?? userData.phone}
                            </span>
                        </>
                    ) : (
                        <>
                            <span className="text-xl text-gray-950">
                                Welcome to Chaharsough
                            </span>
                            <Link
                                onClick={onClose}
                                href={'/auth'}
                                className="text-primary-600 underline"
                            >
                                Sign in Or Sign up
                            </Link>
                        </>
                    )}
                </div>
            </li>
        )
    }
    const MenuItemLayout = ({ children }: { children: ReactNode }) => (
        <span
            className="text-lg font-medium text-grayscale-800"
            onClick={onClose}
        >
            {children}
        </span>
    )
    const MenuTitleLayout = ({ children }: { children: ReactNode }) => (
        <span className="text-xl font-bold text-grayscale-950">{children}</span>
    )
    const MenuSectionLayout = ({ children }: { children: ReactNode }) => (
        <span className="flex flex-col gap-4 border-b-2 pb-4">{children}</span>
    )
    return (
        <ul
            className={cn(
                'fixed bottom-0 left-0 right-0 top-0 z-[55] flex h-full w-full transform flex-col gap-6 overflow-y-auto bg-white px-4 pt-16 transition-all duration-500 ease-in-out',
                open
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
            )}
        >
            <li className="flex h-14 w-full flex-row items-center justify-between">
                <span />
                <span className="text-lg text-gray-950">Menu </span>
                <button
                    onClick={onClose}
                    className={cn(
                        'flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm'
                    )}
                    aria-label="Close menu"
                >
                    <Add className="rotate-45" />
                </button>
            </li>
            <HeaderInfo />
            <li>
                <MenuSectionLayout>
                    <MenuTitleLayout>{company('title')}</MenuTitleLayout>
                    {company
                        .raw('items')
                        ?.map((item: { name: string; link: string }) => (
                            <li key={item.name}>
                                <MenuItemLayout>
                                    <Link
                                        // @ts-expect-error
                                        href={item.link}
                                    >
                                        {item.name}
                                    </Link>
                                </MenuItemLayout>
                            </li>
                        ))}
                </MenuSectionLayout>
            </li>
            <li>
                <MenuSectionLayout>
                    <MenuTitleLayout>{account('title')}</MenuTitleLayout>
                    {account
                        .raw('items')
                        ?.map((item: { name: string; link: string }) => (
                            <li key={item.name}>
                                <MenuItemLayout>
                                    <Link
                                        // @ts-expect-error
                                        href={item.link}
                                    >
                                        {item.name}
                                    </Link>
                                </MenuItemLayout>
                            </li>
                        ))}
                </MenuSectionLayout>
            </li>
            <li>
                <MenuSectionLayout>
                    <MenuTitleLayout>{t('setting')}</MenuTitleLayout>
                    <div className="me-5 flex flex-row items-center justify-between">
                        <span className="text-xl font-medium text-grayscale-800">
                            {t('language')}
                        </span>{' '}
                        <SelectLanguage />
                    </div>
                </MenuSectionLayout>
            </li>
            <li></li>
            {userData && (
                <li onClick={handleLogout}>
                    <MenuItemLayout>Log Out</MenuItemLayout>
                </li>
            )}

            <li>
                <Select>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select a fruit" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Fruits</SelectLabel>
                            <SelectItem value="apple">Apple</SelectItem>
                            <SelectItem value="banana">Banana</SelectItem>
                            <SelectItem value="blueberry">Blueberry</SelectItem>
                            <SelectItem value="grapes">Grapes</SelectItem>
                            <SelectItem value="pineapple">Pineapple</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </li>
        </ul>
    )
}
export default MenuList

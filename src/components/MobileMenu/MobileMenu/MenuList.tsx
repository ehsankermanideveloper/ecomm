'use client'
import { AuthModal } from '@/components/auth/AuthModal'
import useParams from '@/components/auth/hooks/useParams'
import useFooterData from '@/components/footer/useFooterData'
import CustomModal from '@/components/modals/CustomModal'
import SelectLanguage from '@/components/selectLanguage'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'

import { logout, selectAuth } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useQueryClient } from '@tanstack/react-query'
import { Add, ProfileCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import type { FC, ReactNode } from 'react'
import { shallowEqual, useSelector } from 'react-redux'

interface MenuListProps {
    open: boolean
    onClose?: () => void
}

const MenuList: FC<MenuListProps> = ({ open, onClose }) => {
    const { clearParams } = useParams()
    const data = useSelector(selectAuth, shallowEqual)
    const userData = data?.user?.user

    const dispatch = useAppDispatch()
    const queryClient = useQueryClient()
    const t = useTranslations()
    const { account, company } = useFooterData()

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
                <div className="flex flex-1 flex-col items-start justify-around truncate">
                    {userData ? (
                        <>
                            <span className="pointer-events-none text-xl text-gray-950">
                                {userData?.firstName} {userData?.lastName}
                            </span>
                            <span className="pointer-events-none text-base text-grayscale-600">
                                {`${userData?.email ?? userData?.phone}`}
                            </span>
                        </>
                    ) : (
                        <>
                            <span className="text-xl text-gray-950">
                                {t('welcome')}
                            </span>

                            <CustomModal
                                trigger={
                                    <Button className="flex flex-row items-center gap-2 bg-transparent ps-0 font-medium text-primary-600">
                                        {t('sign')}
                                    </Button>
                                }
                                component={(props) => <AuthModal onClose={props.handleClose}  />}
                                onClose={clearParams}
                                modalName=""
                               className="h-full w-full p-0 lg:h-fit lg:w-fit"
                            />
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
                'fixed bottom-0 left-0 right-0 top-0 z-[55] flex h-full w-full transform flex-col gap-6 overflow-y-auto bg-white px-4 pt-16 pb-10 transition-all duration-500 ease-in-out ',
                open
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
            )}
        >
            <li className="relative flex h-14 w-full flex-row items-center justify-between text-center">
                <p className="z-10 text-lg text-grayscale-950">{t('menu')}</p>
                <button
                    onClick={onClose}
                    className={cn(
                        'flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm'
                    )}
                    aria-label={t('close')}
                >
                    <Add className="rotate-45" />
                </button>
            </li>
            <HeaderInfo />
            <li>
                <MenuSectionLayout>
                    <MenuTitleLayout>{company.title}</MenuTitleLayout>
                    {company.items?.map(
                        (item: { name: string; link: string }) => (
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
                        )
                    )}
                </MenuSectionLayout>
            </li>
            <li>
                <MenuSectionLayout>
                    <MenuTitleLayout>{account.title}</MenuTitleLayout>
                    {account.items?.map(
                        (item: { name: string; link: string }) => (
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
                        )
                    )}
                </MenuSectionLayout>
            </li>
            <li>
                <MenuSectionLayout>
                    <MenuTitleLayout>{t('setting')}</MenuTitleLayout>
                    <div className="me-5 flex flex-row items-center justify-between">
                        <span className="text-xl font-medium text-grayscale-800">
                            {t('language')}
                        </span>{' '}
                        <SelectLanguage variant="secondary" />
                    </div>
                </MenuSectionLayout>
            </li>
            {userData && (
                <li onClick={handleLogout}>
                    <MenuItemLayout>{t('logout')}</MenuItemLayout>
                </li>
            )}
        </ul>
    )
}
export default MenuList

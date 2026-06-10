'use client'

import useFooterData from '@/components/footer/useFooterData'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { Add, CallCalling, MessageQuestion, Profile2User } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState, type FC, type ReactNode } from 'react'
import { shallowEqual, useSelector } from 'react-redux'

// import ShowLocationMobile from '@/feature/customerCity/components/ShowLocationMobile'

import CustomerPackageDelivery from '@/components/icons/CustomerPackageDelivery'

interface MenuListProps {
    open: boolean
    onClose?: () => void
}

const MenuList: FC<MenuListProps> = ({ open, onClose }) => {
    const data = useSelector(selectAuth, shallowEqual)
    const userData = data?.user?.user
    const { setModal } = useShowModal()
    const t = useTranslations()
    const { account, company } = useFooterData()

    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    const HeaderInfo = () => {
        return (
            <li className="flex flex-row justify-start gap-4 rounded-2xl bg-primary-50 p-6">
                <Image
                    loading="lazy"
                    className="h-16 w-16"
                    height={64}
                    width={64}
                    alt="user"
                    src="/images/icons/user.svg"
                />
                <div className="flex flex-1 flex-col items-start justify-around truncate">
                    {!mounted ? (
                        <>
                            <span className="text-xl text-gray-950">
                                {t('welcome')}
                            </span>
                            <span className="text-base text-grayscale-600">
                                &nbsp;
                            </span>
                        </>
                    ) : userData ? (
                        <>
                            <span className="pointer-events-none max-w-full truncate text-xl text-gray-950">
                                {userData.firstName} {userData.lastName}
                            </span>
                            <span className="pointer-events-none max-w-full truncate text-base text-grayscale-600">
                                {userData.email ?? userData.phone ?? '-'}
                            </span>
                        </>
                    ) : (
                        <>
                            <span className="text-xl text-gray-950">
                                {t('welcome')}
                            </span>
                            <Button
                                onClick={() => setModal('auth')}
                                className="flex flex-row items-center gap-2 bg-transparent ps-0 font-medium text-primary-600"
                            >
                                {t('sign')}
                            </Button>
                        </>
                    )}
                </div>
            </li>
        )
    }

    // اگر کاربر منو را بست همه زیر منوها هم باید بسته شوند (در صورت وجود زیرمنو)
    // MenuItemLayout را به li تغییر دادم تا ساختار ul>li رعایت شود
    const MenuItemLayout = ({ children }: { children: ReactNode }) => (
        <span className="block w-full text-lg font-medium text-grayscale-800">
            {children}
        </span>
    )

    const MenuTitleLayout = ({ children }: { children: ReactNode }) => (
        <span className="block pb-2 text-xl font-bold text-grayscale-950">
            {children}
        </span>
    )

    const MenuSectionLayout = ({ children }: { children: ReactNode }) => (
        <li className="flex flex-col gap-4 border-b-2 pb-4">{children}</li>
    )

    return (
        <ul
            className={cn(
                'fixed bottom-0 left-0 right-0 top-0 z-[51] flex h-full w-full transform flex-col gap-6 overflow-y-auto bg-white px-4 pb-10 pt-16 transition-all duration-500 ease-in-out',
                open
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
            )}
        >
            <li className="relative flex h-14 w-full flex-row items-center justify-between text-center">
                <p className="z-10 text-lg text-grayscale-950">{t('menu')}</p>
                <button
                    onClick={onClose}
                    className="flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm"
                    aria-label={t('close')}
                    type="button"
                >
                    <Add className="rotate-45" />
                </button>
            </li>

            <HeaderInfo />

            <MenuSectionLayout>
                <MenuTitleLayout>{company.title}</MenuTitleLayout>
                <MenuItemLayout>
                    <Link
                        href={'/about-us'}
                        className="flex flex-row items-center justify-start gap-2 text-base font-semibold font-yakanEnNum"
                    >
                        <Profile2User className="text-primary-600" />
                        <span>
                            {t.rich('about-us', {
                                count: 4,
                                num: (chunks) => (
                                    <span
                                        style={{
                                            fontFamily: 'DM Sans',
                                        }}
                                    >
                                        {chunks}
                                    </span>
                                ),
                            })}
                        </span>
                    </Link>
                </MenuItemLayout>
                <MenuItemLayout>
                    <Link
                        href={'/contact-us'}
                        className="flex flex-row items-center justify-start gap-2 text-base font-semibold"
                    >
                        <CallCalling className="text-primary-600" />
                        {t('contact-us')}
                    </Link>
                </MenuItemLayout>

                <MenuItemLayout>
                    <a
                        target="_blank"
                        className="flex flex-row items-center justify-start gap-2 text-base font-semibold"
                        href={'https://4sough.com/l/helpdesk/'}
                    >
                        <MessageQuestion className="text-primary-600" />
                        {t('help-center')}
                    </a>
                </MenuItemLayout>
                <MenuItemLayout>
                    <Link
                        href={{
                            pathname: '/landing/seller',
                        }}
                        className="flex flex-row items-center justify-start gap-2 text-base font-semibold"
                    >
                        <CustomerPackageDelivery size={24} />{' '}
                        {t('start-selling')}
                    </Link>
                </MenuItemLayout>
            </MenuSectionLayout>

            {mounted && userData?.status && (
                <MenuSectionLayout>
                    <MenuTitleLayout>{company.title}</MenuTitleLayout>
                    <ul className="flex flex-col gap-1">
                        {company.items &&
                            Array.isArray(company.items) &&
                            company.items
                                .filter((item: any) => item?.name && item?.link)
                                .map((item: { name: string; link: string }) => (
                                    <li
                                        key={`company-${item.link}-${item.name}`}
                                    >
                                        <MenuItemLayout>
                                            <Link
                                                // @ts-expect-error
                                                href={item.link}
                                                onClick={onClose}
                                            >
                                                {item.name}
                                            </Link>
                                        </MenuItemLayout>
                                    </li>
                                ))}
                    </ul>
                </MenuSectionLayout>
            )}

            {mounted && userData?.status && account?.title && (
                <MenuSectionLayout>
                    <MenuTitleLayout>{account.title}</MenuTitleLayout>
                    <ul className="flex flex-col gap-1">
                        {account.items &&
                            Array.isArray(account.items) &&
                            account.items
                                .filter((item: any) => item?.name && item?.link)
                                .map((item: { name: string; link: string }) => (
                                    <li
                                        key={`account-${item.link}-${item.name}`}
                                    >
                                        <MenuItemLayout>
                                            <Link
                                                // @ts-expect-error
                                                href={item.link}
                                                onClick={onClose}
                                            >
                                                {item.name}
                                            </Link>
                                        </MenuItemLayout>
                                    </li>
                                ))}
                    </ul>
                </MenuSectionLayout>
            )}
        </ul>
    )
}

export default MenuList

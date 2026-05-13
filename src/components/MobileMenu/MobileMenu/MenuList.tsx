'use client'

import useFooterData from '@/components/footer/useFooterData'
import Logout from '@/components/logout/Logout'
import SelectLanguage from '@/components/selectLanguage'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { Button } from '@/components/ui/button'
import ShowLocationMobile from '@/feature/customerCity/components/ShowLocationMobile'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import {
    Add,
    CallCalling,
    LanguageSquare,
    LogoutCurve,
    Map,
    MessageQuestion,
    Personalcard,
    Profile2User,
    TaskSquare,
} from 'iconsax-react'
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
                            <span className="pointer-events-none text-xl text-gray-950">
                                {userData.firstName} {userData.lastName}
                            </span>
                            <span className="pointer-events-none text-base text-grayscale-600">
                                {userData.email ?? userData.phone}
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
                    <MenuTitleLayout>{account.title}</MenuTitleLayout>
                    <MenuItemLayout>
                        <Link
                            href={'/dashboard'}
                            className="flex flex-row items-center justify-start gap-2 text-base font-semibold"
                        >
                            <Personalcard className="text-primary-600" />
                            {t('your-account')}
                        </Link>
                    </MenuItemLayout>
                    <MenuItemLayout>
                        <Link
                            href={'/dashboard/order'}
                            className="flex flex-row items-center justify-start gap-2 text-base font-semibold"
                        >
                            <TaskSquare className="text-primary-600" />
                            {t('your-orders')}
                        </Link>
                    </MenuItemLayout>

                    {/* {account.items?.map(
                        (item: { name: string; link: string }) => (
                            <li key={item.name}>
                                <MenuItemLayout>
                                    <Link
                                        className="flex flex-row items-center justify-start gap-2 text-base font-semibold"
                                       
                                        href={item.link}
                                    >
                                        {item.name}
                                    </Link>
                                </MenuItemLayout>
                            </li>
                        )
                    )} */}
                </MenuSectionLayout>
            )}

            <MenuSectionLayout>
                <MenuTitleLayout>{t('setting')}</MenuTitleLayout>
                <div className="me-5 flex flex-row items-center justify-between">
                    <span className="flex flex-row items-center justify-start gap-2 text-base font-semibold text-grayscale-800">
                        <LanguageSquare className="text-primary-600" />
                        {t('language')}
                    </span>

                    <SelectLanguage variant="secondary" />
                </div>
                <div className="me-5 flex flex-row items-center justify-between">
                    <span className="flex flex-row items-center justify-start gap-2 text-base font-semibold text-grayscale-800">
                        <Map className="text-primary-600" />
                        {t('select-location')}
                    </span>
                    <section>
                        <ShowLocationMobile />
                    </section>
                </div>
                {mounted && userData && (
                    <li>
                        <MenuItemLayout>
                            <Logout
                                trigger={
                                    <MenuItemLayout>
                                        <section className="flex flex-row items-center justify-start gap-2 text-base font-semibold text-grayscale-800">
                                            <LogoutCurve
                                                variant="Outline"
                                                className="rotate-180 text-primary-600 rtl:rotate-0"
                                            />
                                            {t('logout')}
                                        </section>
                                    </MenuItemLayout>
                                }
                            />
                        </MenuItemLayout>
                    </li>
                )}
            </MenuSectionLayout>
        </ul>
    )
}

export default MenuList

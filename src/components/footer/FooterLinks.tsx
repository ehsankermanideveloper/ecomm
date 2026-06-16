'use client'
import { type FC } from 'react'

import { Locale } from '@/i18n/routing'
import formatAfghanPhoneNumber from '@/lib/formatAfghanPhoneNumber'
import { Link } from '@/navigation'
import { SupportResult } from '@/queries/settings/useSupport'
import useUserData from '@/queries/user/useUserData'
import { Apple, Call, Clock, Sms, Whatsapp } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import ContainerPrimary from '../containers/primary'
import Android from '../icons/android'
import useFooterData from './useFooterData'
import { cn } from '@/lib/utils'

interface FooterLinksProps {
    supportData?: SupportResult
}

const FooterLinks: FC<FooterLinksProps> = ({ supportData }) => {
    const t = useTranslations()

    const supportPhone = supportData?.phone
    const supportEmail = supportData?.email

    const locale = useLocale() as Locale
    const { account, company, socialNetworks, useful } = useFooterData()
    const { status } = useUserData()
    const { setModal } = useShowModal()

    return (
        <div className="bg-grayscale-100 py-20">
            <ContainerPrimary>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-5">
                    {/* Useful Links Section */}
                    <div className="md:col-span-1 lg:col-span-1">
                        <TitleList title={useful.title} />
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {useful.items?.map(
                                (
                                    item: { link: string; name: string },
                                    index: number
                                ) =>
                                    item.link.startsWith('http') ? (
                                        <li key={`useful-item-${index}`}>
                                            <a href={item?.link}>{item.name}</a>
                                        </li>
                                    ) : (
                                        <li key={`useful-item-${index}`}>
                                            <a href={`/${locale}${item?.link}`}>
                                                {item.name}
                                            </a>
                                        </li>
                                    )
                            )}
                        </ul>
                    </div>

                    {/* Account Section */}
                    <div className="md:col-span-1 lg:col-span-1">
                        <TitleList title={account.title} />
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {account.items?.map(
                                (
                                    item: { link: string; name: string },
                                    index: number
                                ) => (
                                    <li key={`account-item-${index}`}>
                                        {status === 'succeeded' ? (
                                            <Link
                                                // @ts-expect-error
                                                href={item.link}
                                            >
                                                {item.name}
                                            </Link>
                                        ) : (
                                            <button
                                                className="cursor-pointer"
                                                onClick={() => setModal('auth')}
                                            >
                                                {item.name}
                                            </button>
                                        )}
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Company Section */}
                    <div className="md:col-span-1 lg:col-span-1">
                        <TitleList title={company.title} />
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            <li>
                                <Link
                                    href={'/about-us'}
                                    className="font-yakanEnNum"
                                >
                                    {t.rich('about-us', {
                                        count: 4,
                                        num: (chunks) => <span>{chunks}</span>,
                                    })}
                                </Link>
                            </li>
                            <li>
                                <Link href={'/contact-us'}>
                                    {t('contact-us')}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Section */}
                    <div className="md:col-span-1 lg:col-span-1">
                        <TitleList title={socialNetworks.title} />
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-grayscale-950">
                            <li className="flex items-center gap-2">
                                <Call variant="Bold" size={18} />
                                <a
                                    href={`tel:${supportPhone}`}
                                    rel="noopener noreferrer"
                                    dir="ltr"
                                >
                                    {supportPhone &&
                                        formatAfghanPhoneNumber(supportPhone)}
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Whatsapp variant="Bold" size={18} />
                                <a
                                    href={`https://wa.me/${supportPhone}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Chat on WhatsApp"
                                    dir="ltr"
                                >
                                    {formatAfghanPhoneNumber(
                                        supportPhone as string
                                    )}
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Sms variant="Bold" size={18} />
                                <a
                                    href={`mailto:${supportEmail}`}
                                    rel="noopener noreferrer"
                                    className="font-yakanEnNum"
                                >
                                    {supportEmail}
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Clock variant="Bold" size={18} />
                                <span>{supportData?.workTime}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Download Apps Section */}
                    <div className="md:col-span-1 lg:col-span-1">
                        <TitleList title={t('download-applications')} />
                        <div className="mt-4 grid grid-cols-1 gap-2">
                            <a
                                href={supportData?.androidDownloadLink || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'inline-flex w-[200px] items-center justify-between whitespace-nowrap rounded-md bg-[#131553] px-4 py-3 text-sm font-medium text-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                                    supportData?.androidDownloadLink
                                        ? ''
                                        : 'pointer-events-none opacity-50'
                                )}
                            >
                                {t('download-for-android')}
                                <Android />
                            </a>

                            <a
                                href={supportData?.iosDownloadLink || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'inline-flex w-[200px] items-center justify-between whitespace-nowrap rounded-md bg-[#131553] px-4 py-3 text-sm font-medium text-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                                    supportData?.iosDownloadLink
                                        ? ''
                                        : 'pointer-events-none opacity-50'
                                )}
                            >
                                {t('download-for-iOS')}
                                <Apple size={20} variant="Bold" />
                            </a>
                            {/* Magazine Section */}
                            <a
                                href="https://4sough.com/mag/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <div className="flex w-[200px] items-center gap-2 rounded-lg py-3">
                                    <Image
                                        loading="lazy"
                                        height={32}
                                        width={32}
                                        src="/images/magazine.png"
                                        alt="4Sough Magazine"
                                        className="h-8 w-8 rounded object-cover"
                                    />
                                    <span
                                        className="text-sm font-semibold text-primary-600"
                                        style={{
                                            fontWeight: 600,
                                            fontSize: '14px',
                                        }}
                                    >
                                        {t('magazine')}
                                    </span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </ContainerPrimary>
        </div>
    )
}
export default FooterLinks

function TitleList({ title }: { title: string }) {
    return (
        <span className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
            {title}
        </span>
    )
}

'use client'
import { type FC } from 'react'

import { Locale } from '@/i18n/routing'
import formatAfghanPhoneNumber from '@/lib/formatAfghanPhoneNumber'
import { Link } from '@/navigation'
import { Apple, Call, Clock, Sms, Whatsapp } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import ContainerPrimary from '../containers/primary'
import { Button } from '../ui/button'
import useFooterData from './useFooterData'
import useSupport, { SupportResult } from '@/queries/settings/useSupport'
import useUserData from '@/queries/user/useUserData'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import Android from '../icons/android'

interface FooterLinksProps {
    supportData?:SupportResult
}

const FooterLinks: FC<FooterLinksProps> = ({supportData}) => {
    const t = useTranslations()
    const { data } = useSupport()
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
                                ) => (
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
                            {company.items?.map(
                                (
                                    item: { link: string; name: string },
                                    index: number
                                ) => (
                                    <li key={`company-item-${index}`}>
                                        <Link
                                            href={item.link as any}
                                            target={
                                                item.link ===
                                                'https://ecomm-dev-seller.liara.run'
                                                    ? '_blank'
                                                    : '_self'
                                            }
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                )
                            )}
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
                                    style={{
                                        fontFamily: `var(--DM_Sans)`,
                                    }}
                                >
                                    {supportEmail}
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <Clock
                                    variant="Bold"
                                    size={18}
                                    className="mt-1"
                                />
                                <div className="flex flex-col md:flex-row md:items-center md:gap-1">
                                    {data?.result?.workTime
                                        ?.split('،')
                                        ?.map((part, index) => (
                                            <span
                                                key={index}
                                                className="text-sm"
                                            >
                                                {part}
                                                {index === 0 && (
                                                    <span className="hidden md:inline">
                                                        ،
                                                    </span>
                                                )}
                                            </span>
                                        ))}
                                </div>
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
                            >
                                <Button
                                    disabled={
                                        !supportData?.androidDownloadLink
                                    }
                                    type="button"
                                    className="w-[200px] justify-between rounded-lg bg-[#1C2A4F] px-4 py-3"
                                >
                                    {t('download-for-android')}
                                    <Android />
                                </Button>
                            </a>
                            <a
                                href={supportData?.iosDownloadLink || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button
                                    disabled={!supportData?.iosDownloadLink}
                                    type="button"
                                    className="w-[200px] justify-between rounded-lg bg-[#1C2A4F] px-4 py-3"
                                >
                                    {t('download-for-iOS')}
                                    <Apple size={20} variant="Bold" />
                                </Button>
                            </a>
                            {/* Magazine Section */}
                            <a
                                href="https://4sough.com/mag/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <div className="flex w-[200px] items-center gap-2 rounded-lg py-3">
                                    <img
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

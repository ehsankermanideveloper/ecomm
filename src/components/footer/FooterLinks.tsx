'use client'
import { type FC } from 'react'
import LogoWithText from '../logo/logoWithText'

import { Link } from '@/navigation'
import useFeaturedCategories from '@/queries/categories/useMenuCategories'
import { useLocale, useTranslations } from 'next-intl'
import ContainerPrimary from '../containers/primary'
import { Button } from '../ui/button'
import { Android, Apple, Call, Clock, Sms, Whatsapp } from 'iconsax-react'
import { Locale } from '@/i18n/routing'
import formatAfghanPhoneNumber from '@/lib/formatAfghanPhoneNumber'

interface FooterLinksProps {}

const FooterLinks: FC<FooterLinksProps> = ({}) => {
    const supportPhone = process.env.NEXT_PUBLIC_SUPPORT_PHONE
    const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL
    const androidLink = process.env.NEXT_PUBLIC_LINK_ANDROID
    const iosLink = process.env.NEXT_PUBLIC_LINK_IOS

    const locale = useLocale() as Locale
    const useful = useTranslations('footer.useful')
    const socialNetworks = useTranslations('footer.socialNetworks')
    const company = useTranslations('footer.company')

    const account = useTranslations('footer.account')
    const download = useTranslations('footer.download')

    const workTime = {
        en: 'Sun - Thu, 9am - 5pm',
        'fa-AF': 'یکشنبه تا پنجشنبه، ۹ صبح - ۵ عصر',
        ps: 'یکشنبه تر پنجشنبه، سهار ۹ بجې - مازیګر ۵ بجې',
    }

    return (
        <div className="bg-grayscale-100 py-10">
            <ContainerPrimary>
                <div className="flex w-full flex-row justify-between">
                    <div>
                        <TitleList title={useful('title')} />
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {useful
                                .raw('items')
                                ?.map(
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

                    <div>
                        <TitleList title={account('title')} />
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {account
                                .raw('items')
                                ?.map(
                                    (
                                        item: { link: string; name: string },
                                        index: number
                                    ) => (
                                        <li key={`account-item-${index}`}>
                                            <Link
                                                // @ts-expect-error
                                                href={item.link}
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    )
                                )}
                        </ul>
                    </div>

                    <div>
                        <TitleList title={company('title')} />
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {company
                                .raw('items')
                                ?.map(
                                    (
                                        item: { link: string; name: string },
                                        index: number
                                    ) => (
                                        <li key={`company-item-${index}`}>
                                            <Link
                                                // @ts-expect-error
                                                href={item.link}
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    )
                                )}
                        </ul>
                    </div>

                    <div>
                        <TitleList title={socialNetworks('title')} />
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-grayscale-950">
                            <li className="flex items-center gap-2">
                                <Call variant="Bold" size={18} />
                                <a
                                    href={`tel:${supportPhone}`}
                                    rel="noopener noreferrer"
                                    dir="ltr"
                                >
                                    {formatAfghanPhoneNumber(
                                        supportPhone as string
                                    )}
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
                                >
                                    {supportEmail}
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Clock variant="Bold" size={18} />
                                <span>{workTime[locale]}</span>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col items-start justify-start gap-4">
                        <TitleList title={download('title')} />
                        <div className="grid grid-cols-1 gap-2">
                            <a href={androidLink}>
                                <Button
                                    type="button"
                                    className="w-full gap-3 rounded-lg bg-[#1C2A4F]"
                                >
                                    {download('android')}
                                    <Android size={18} variant="Bold" />
                                </Button>
                            </a>
                            <a
                                href={iosLink}
                                className="pointer-events-none select-none opacity-50"
                            >
                                <Button
                                    type="button"
                                    className="w-full gap-3 rounded-lg bg-[#1C2A4F]"
                                >
                                    {download('ios')}
                                    <Apple size={18} variant="Bold" />
                                </Button>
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
        <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
            {title}
        </h4>
    )
}

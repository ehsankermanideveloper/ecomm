'use client'
import type { FC } from 'react'
import LogoWithText from '../logo/logoWithText'

import { Link } from '@/navigation'
import useWidgets from '@/queries/widgets/useWidgets'
import ContainerPrimary from '../containers/primary'

interface FooterLinksProps {}

export const usHelp = [
    { name: 'Your Account', link: '/dashboard/profile' },
    { name: 'Your Orders', link: '#' },
    { name: 'Shipping Rates & Policies', link: '#' },
    { name: 'Returns & Replacements', link: '#' },
    { name: 'Help', link: '#' },
    { name: 'E-Comme App Download', link: '#' },
]

export const gettingUs = [
    { name: 'About E-Comme', link: '#' },
    { name: 'Blog', link: '#' },
    { name: 'Contact us', link: '#' },
    { name: 'Seller Center', link: '#' },
]

const socialNetworks = [
    { name: 'Whatsapp', link: 'https://wa.me/989155706221' },
    { name: 'Twitter', link: 'https://x.com/bsla_tech/' },
    {
        name: 'Linkedin',
        link: 'https://www.linkedin.com/company/bsla-technologies',
    },
    { name: 'Telegram', link: 'https://t.me/bsla_technologies' },
]





const FooterLinks: FC<FooterLinksProps> = ({}) => {
    const { result } = useWidgets()
    const categories = result?.length ? result[1] : []

    return (
        <div className="bg-[#f7f7f7] py-10">
            <ContainerPrimary>
                <div className="flex w-full flex-row justify-between">
                    <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                        <span className="text-base font-bold text-[#000]">
                            Categories
                        </span>
                        {categories?.data?.map((category) => (
                            <li key={category?.id}>
                                <Link href={`/search/${category?.slug}`}>
                                    {category?.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                        <span className="text-base font-bold text-[#000]">
                            Let Us Help You
                        </span>
                        {usHelp?.map((item, index) => (
                            <li key={`upHelp-item-${index}`}>
                                <Link
                                    href={item?.link}
                                    className="pointer-events-none opacity-30"
                                >
                                    {item?.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                        <span className="text-base font-bold text-[#000]">
                            Get to know us
                        </span>
                        {gettingUs?.map((item, index) => (
                            <li key={`gettingUs-item-${index}`}>
                                <Link
                                    href={item?.link}
                                    className="pointer-events-none opacity-30"
                                >
                                    {item?.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                        <span className="text-base font-bold text-[#000]">
                            Social Networks
                        </span>
                        {socialNetworks?.map((item, index) => (
                            <li key={`social-item-${index}`}>
                                <Link
                                    href={item?.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {item?.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-col items-start justify-start gap-3">
                        <LogoWithText />

                        <div className="mt-3 text-grayscale-950">
                            <p className="font-semibold">
                                Support phone number
                            </p>
                            <Link
                                href={`tel:+989155706221`}
                                className="text-sm underline-offset-4 hover:underline"
                            >
                                +98-915 570 6221
                            </Link>
                        </div>

                        <div className="text-grayscale-950">
                            <p className="font-semibold">Support email</p>
                            <Link
                                href={`mailto:hi@bsla.dev`}
                                className="text-sm underline-offset-4 hover:underline"
                            >
                                hi@bsla.dev
                            </Link>
                        </div>

                        <div className="text-sm text-grayscale-950">
                            We answer you 24 hours a day, 7 days a week
                        </div>
                    </div>
                </div>
            </ContainerPrimary>
        </div>
    )
}
export default FooterLinks

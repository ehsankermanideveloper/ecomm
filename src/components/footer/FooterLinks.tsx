'use client'
import type { FC } from 'react'
import LogoWithText from '../logo/logoWithText'

import { Link } from '@/navigation'
import useWidgets from '@/queries/widgets/useWidgets'
import ContainerPrimary from '../containers/primary'
import { useTranslations } from 'next-intl'

interface FooterLinksProps {}

const FooterLinks: FC<FooterLinksProps> = ({}) => {
    const { result } = useWidgets()
    const categories = result?.length ? result[1] : []

    const socialNetworks = useTranslations('footer.socialNetworks')
    const categoriesTitle = useTranslations('footer.categories')
    const helpUs = useTranslations('footer.helpUs')
    const gettingUs = useTranslations('footer.gettingUs')

    return (
        <div className="bg-[#f7f7f7] py-10">
            <ContainerPrimary>
                <div className="flex w-full flex-row justify-between">
                    <div>
                        <span className="text-base font-bold text-[#000]">
                            {categoriesTitle('title')}
                        </span>
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {categories?.data?.map((category) => (
                                <li key={category?.id}>
                                    <Link href={`/search/${category?.slug}`}>
                                        {category?.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <span className="text-base font-bold text-[#000]">
                            {helpUs('title')}
                        </span>
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {helpUs.raw('items')?.map((item, index) => (
                                <li key={`upHelp-item-${index}`}>
                                    <Link href={item?.link}>{item?.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <span className="text-base font-bold text-[#000]">
                            {gettingUs('title')}
                        </span>
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {gettingUs.raw('items')?.map((item, index) => (
                                <li key={`gettingUs-item-${index}`}>
                                    <Link href={item?.link}>{item?.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <span className="text-base font-bold text-[#000]">
                            {socialNetworks('title')}
                        </span>
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {socialNetworks.raw('items')?.map((item, index) => (
                                <li key={`social-item-${index}`}>
                                    <Link
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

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

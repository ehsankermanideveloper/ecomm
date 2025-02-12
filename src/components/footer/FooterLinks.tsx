'use client'
import { type FC } from 'react'
import LogoWithText from '../logo/logoWithText'

import { Link } from '@/navigation'
import useWidgets from '@/queries/widgets/useWidgets'
import { useTranslations } from 'next-intl'
import ContainerPrimary from '../containers/primary'
import SelectLanguage from '../selectLanguage'

interface FooterLinksProps {}

const FooterLinks: FC<FooterLinksProps> = ({}) => {
    const { data } = useWidgets()
    const categories = data?.productCategoryWidget

    const t = useTranslations()
    const socialNetworks = useTranslations('footer.socialNetworks')
    const gettingUs = useTranslations('footer.gettingUs')

    const helpUs = useTranslations('footer.helpUs')

    return (
        <div className="bg-[#f7f7f7] py-10">
            <ContainerPrimary>
                <div className="flex w-full flex-row justify-between">
                    <div>
                        <span className="text-base font-bold text-[#000]">
                            {t('categories')}
                        </span>
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {categories?.data?.map((category, index) => {
                                if (index > 4) return null
                                return (
                                    <li key={category?.id}>
                                        <Link
                                            // @ts-expect-error
                                            href={`/search/${category?.slug}`}
                                        >
                                            {category?.name}
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    <div>
                        <span className="text-base font-bold text-[#000]">
                            {helpUs('title')}
                        </span>
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {helpUs
                                .raw('items')
                                ?.map(
                                    (
                                        item: { link: string; name: string },
                                        index: number
                                    ) => (
                                        <li key={`upHelp-item-${index}`}>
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
                        <span className="text-base font-bold text-[#000]">
                            {gettingUs('title')}
                        </span>
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {gettingUs
                                .raw('items')
                                ?.map(
                                    (
                                        item: { link: string; name: string },
                                        index: number
                                    ) => (
                                        <li key={`gettingUs-item-${index}`}>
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
                        <span className="text-base font-bold text-[#000]">
                            {socialNetworks('title')}
                        </span>
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                            {socialNetworks
                                .raw('items')
                                ?.map(
                                    (
                                        item: { link: string; name: string },
                                        index: number
                                    ) => (
                                        <li key={`social-item-${index}`}>
                                            <Link
                                                // @ts-expect-error
                                                href={item.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    )
                                )}
                        </ul>
                    </div>

                    <div className="flex flex-col items-start justify-start gap-3">
                        <LogoWithText />

                        <SelectLanguage />
                    </div>
                </div>
            </ContainerPrimary>
        </div>
    )
}
export default FooterLinks

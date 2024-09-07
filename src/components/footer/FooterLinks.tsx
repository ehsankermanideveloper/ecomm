'use client'
import type { FC } from 'react'
import LogoWithText from '../logo/logoWithText'

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuTrigger,
} from '../ui/navigation-menu'
import { Button } from '../ui/button'
import SelectLanguage from '../selectLanguage'
import useWidgets from '@/queries/widgets/useWidgets'
import { Link } from '@/navigation'
import ContainerPrimary from '../containers/primary'

interface FooterLinksProps {}

const data = [
    {
        'Let Us Help You': [
            'Your Account',
            'Your Orders',
            'Shipping Rates & Policies',
            'Returns & Replacements',
            'Help',
            'E-Comme App Download',
        ],
    },
    {
        'Get to know us': [
            'About E-Comme',
            'Blog',
            'Contact us',
            'Seller Center',
        ],
    },
    {
        'Social Networks': [
            'Instagram',
            'Facebook',
            'Whatsapp',
            'Twitter',
            'Telegram',
        ],
    },
]

const FooterLinks: FC<FooterLinksProps> = ({}) => {
    const { result } = useWidgets()
    const categories = result?.length ? result[1] : []

    return (
        <div className="bg-[#f7f7f7] py-10">
            <ContainerPrimary>
                <ul className="flex w-full flex-row justify-between">
                    <li>
                        <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151] opacity-30">
                            <span className="text-base font-bold text-[#000]">
                                Categories
                            </span>
                            {categories?.data?.map((category) => {
                                const id = category?.id
                                const slug = category?.slug
                                const name = category?.name
                                return (
                                    <li key={id}>
                                        <Link href={`/search/${slug}`}>
                                            {name}
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </li>
                    {data?.map((item, index) => (
                        <li key={index} className="opacity-30">
                            {Object.keys(item)?.map((category) => (
                                <ul
                                    key={category}
                                    className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]"
                                >
                                    <span className="text-base font-bold text-[#000]">
                                        {Object.keys(item)}
                                    </span>
                                    {item[category]?.map((link) => (
                                        <li key={link}>{link}</li>
                                    ))}
                                </ul>
                            ))}
                        </li>
                    ))}
                    <li className="flex flex-col items-start justify-start gap-6">
                        <LogoWithText />
                        <div className="rounded-[0.5rem] border border-[#A6A6A6] px-4 py-3 opacity-30">
                            <SelectLanguage />
                        </div>
                    </li>
                </ul>
            </ContainerPrimary>
        </div>
    )
}
export default FooterLinks

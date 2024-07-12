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

interface FooterLinksProps {}

const data = [
    {
        Categories: [
            'Electronics',
            'Fashion',
            'Home & kitchen',
            'Beauty & personal care',
            'Sports & outdoors',
            'Books, movies & Music',
            'Toys & games',
            'Automotive & industrial',
        ],
    },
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
    return (
        <div className="bg-[#f7f7f7] py-10">
            <ul className="m-auto flex w-full max-w-[1440px] flex-row justify-between">
                {data.map((item, index) => (
                    <li key={index}>
                        {Object.keys(item).map((category) => (
                            <ul key={category} className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                                <span className="text-base font-bold text-[#000]">
                                    {Object.keys(item)}
                                </span>
                                {item[category].map((link) => (
                                    <li key={link}>{link}</li>
                                ))}
                            </ul>
                        ))}
                    </li>
                ))}
                <li className="flex flex-col items-start justify-start gap-6">
                    <LogoWithText />
                    <div className="rounded-[8px] border border-[#A6A6A6] px-4 py-3">
                        <SelectLanguage />
                    </div>
                </li>
            </ul>
        </div>
    )
}
export default FooterLinks

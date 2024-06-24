import type { FC } from 'react'
import LogoWithText from '../logo/logoWithText'

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuTrigger,
} from '../ui/navigation-menu'
import { Button } from '../ui/button'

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
            <ul className="m-auto flex w-full max-w-[1320px] flex-row justify-between">
                {data.map((item) => (
                    <li>
                        {Object.keys(item).map((category) => (
                            <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                                <span className="text-base font-bold text-[#000]">
                                    {Object.keys(item)}
                                </span>
                                {item[category].map((link) => (
                                    <li>{link}</li>
                                ))}
                            </ul>
                        ))}
                    </li>
                ))}
                <li className="flex flex-col items-start justify-start gap-6">
                    <LogoWithText />
                    <Button
                        variant="ghost"
                        className="rounded-[8px] border border-[#A6A6A6] px-4 py-3"
                    >
                        <NavigationMenu>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="bg-transparent pr-0">
                                    <img src="https://flagsapi.com/EN/flat/24.png" />
                                    English
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                                        <li className="flex flex-row items-center justify-start">
                                            <img src="https://flagsapi.com/IR/flat/24.png" />
                                            Persian
                                        </li>
                                    </ul>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenu>
                    </Button>
                </li>
            </ul>
        </div>
    )
}
export default FooterLinks

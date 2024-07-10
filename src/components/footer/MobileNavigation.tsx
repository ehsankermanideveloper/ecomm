'use client'
import {
    Heart,
    Home,
    Home2,
    Home3,
    HomeHashtag,
    HomeTrendUp,
    ProfileCircle,
    SearchStatus,
} from 'iconsax-react'
import Link from 'next/link'
import { useState, type FC } from 'react'
import ShoppingCartIcon from '../ShoppingCartIcon.tsx'
import { cn } from '@/lib/utils'

interface MobileNavigationProps {}

const MobileNavigation: FC<MobileNavigationProps> = ({}) => {
    const [selected, setSelected] = useState('Home')

    const items = [
        {
            icon: (
                <ProfileCircle
                    variant={selected === 'Account' ? 'Bold' : 'Outline'}
                    className="h-6 w-6"
                />
            ),
            title: 'Account',
            url: '#',
        },
        {
            icon: (
                <Heart variant={selected === 'Favorite' ? 'Bold' : 'Outline'} />
            ),
            title: 'Favorite',
            url: '#',
        },
        {
            icon: (
                <ShoppingCartIcon
                    variant={selected === 'Cart' ? 'Bold' : 'Outline'}
                    className={cn(
                        'text-[#797979]',
                        selected === 'Cart' && 'text-[#4A8CE7]'
                    )}
                />
            ),
            title: 'Cart',
            url: '/cart',
        },
        {
            icon: (
                <SearchStatus
                    variant={selected === 'Category' ? 'Bold' : 'Outline'}
                />
            ),
            title: 'Category',
            url: '/category/test',
        },
        {
            icon: <Home variant={selected === 'Home' ? 'Bold' : 'Outline'} />,
            title: 'Home',
            url: '/',
        },
    ]

    return (
        <ul
            className="fixed bottom-0 z-50 flex h-24 w-full flex-row-reverse items-start justify-around bg-[#fff] px-1 pt-4 text-[#797979]"
            style={{
                boxShadow: '0 -4px 4px 0 rgba(208,208,208, 0.25)',
            }}
        >
            {items.map((item) => (
                <Link
                    key={item.title}
                    href={item.url}
                    onClick={() => setSelected(item.title)}
                >
                    <li
                        className={cn(
                            'flex flex-col items-center justify-center gap-4',
                            selected === item.title && 'text-[#4A8CE7]'
                        )}
                    >
                        {item.icon}
                        <span>{item.title}</span>
                    </li>
                </Link>
            ))}
        </ul>
    )
}
export default MobileNavigation

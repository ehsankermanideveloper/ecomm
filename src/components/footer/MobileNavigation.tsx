'use client'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'
import { Heart, Home, ProfileCircle, SearchStatus } from 'iconsax-react'
import { useState, type FC } from 'react'
import ShoppingCartIcon from '../ShoppingCartIcon.tsx'
import ButtonFavorite from '../buttons/favorite/index.jsx'
import { useQuery } from '@tanstack/react-query'
import getFavorite from '@/queries/wishlists/getFavorite'

interface MobileNavigationProps {}

const MobileNavigation: FC<MobileNavigationProps> = ({}) => {
    const userData = useAppSelector(selectAuth)
    const user = userData?.user

    const { data: dataFav } = useQuery({
        queryKey: ['get-favorite'],
        queryFn: getFavorite,
    })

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
            url: user ? '/dashboard' : '/auth',
        },
        {
            icon: (
                <div className="relative">
                    <div className="absolute -end-1.5 -top-1 z-10 flex aspect-square w-4 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                        {dataFav?.result?.length ?? 0}
                    </div>
                    <Heart
                        variant={selected === 'Favorite' ? 'Bold' : 'Outline'}
                    />
                </div>
            ),
            title: 'Favorites',
            url: '/dashboard/myList',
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
        // {
        //     icon: (
        //         <SearchStatus
        //             variant={selected === 'Category' ? 'Bold' : 'Outline'}
        //         />
        //     ),
        //     title: 'Category',
        //     url: '/category/test',
        // },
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
                            'flex flex-col items-center justify-center gap-2',
                            selected === item.title && 'text-[#4A8CE7]'
                        )}
                    >
                        {item.icon}
                        <span className="text-sm">{item.title}</span>
                    </li>
                </Link>
            ))}
        </ul>
    )
}
export default MobileNavigation

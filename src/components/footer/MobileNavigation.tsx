'use client'

import ShoppingCartIcon from '@/components/ShoppingCartIcon.tsx'
import { cn } from '@/lib/utils'
import { Link, usePathname } from '@/navigation'
import { Home, ProfileCircle, SearchStatus } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useState, type FC } from 'react'
// import WishlistIcon from '../wishListIcon/wishlistIcon'
// import useFavorites from '@/queries/wishlists/useFavorites'
import { useAppSelector } from '@/redux/store'
import { selectAuth } from '@/redux/auth/authSlice'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { AuthModal } from '../auth/AuthModal'

interface MobileNavigationProps {}

const MobileNavigation: FC<MobileNavigationProps> = ({}) => {
    const t = useTranslations()
    const { hideModal, setModal } = useShowModal()
    // const { data } = useFavorites()
    const pathname = usePathname()
    const userData = useAppSelector(selectAuth)
    const user = userData?.user

    const [selected, setSelected] = useState('Home')

    const showAuthForm = () => {
        if (!user) setModal(<AuthModal onClose={hideModal} />)
    }

    const items = [
        {
            icon: (
                <ProfileCircle
                    onClick={showAuthForm}
                    variant={pathname === '/dashboard' ? 'Bold' : 'Outline'}
                    className="h-6 w-6"
                />
            ),
            title: t('account'),
            url: user ? '/dashboard' : '',
        },
        // {
        //     icon: (
        //         <WishlistIcon
        //             variant={
        //                 (pathname as string) === '/dashboard/myList'
        //                     ? 'Bold'
        //                     : 'Outline'
        //             }
        //             count={data?.result?.length as number}
        //         />
        //     ),
        //     title: t('favorites'),
        //     url: '/dashboard/myList',
        // },
        {
            icon: (
                <ShoppingCartIcon
                    variant={pathname === '/cart' ? 'Bold' : 'Outline'}
                    className={cn(
                        'text-[#797979]',
                        pathname === '/cart' && 'text-[#4A8CE7]'
                    )}
                />
            ),
            title: t('cart'),
            url: '/cart',
        },
        {
            icon: (
                <SearchStatus
                    variant={
                        pathname === '/category-mobile' ? 'Bold' : 'Outline'
                    }
                />
            ),
            title: t('category'),
            url: '/category-mobile',
        },
        {
            icon: <Home variant={pathname === '/' ? 'Bold' : 'Outline'} />,
            title: t('home'),
            url: '/',
        },
    ]

    return (
        <ul
            className="fixed bottom-0 z-[49] flex h-20 w-full flex-row-reverse items-start justify-around bg-[#fff] px-1 pt-4 text-[#797979]"
            style={{
                boxShadow: '0 -4px 4px 0 rgba(208,208,208, 0.25)',
            }}
        >
            {items.map((item) => (
                <Link
                    key={item.title}
                    // @ts-expect-error
                    href={item.url}
                    onClick={() => setSelected(item.title)}
                >
                    <li
                        className={cn(
                            'flex flex-col items-center justify-center gap-2',
                            // selected === item.title && 'text-[#4A8CE7]',
                            pathname === item?.url && 'text-primary-600'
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

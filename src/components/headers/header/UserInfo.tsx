import { Button } from '@/components/ui/button'
import StartSellingButtonOnHeader from '@/feature/startSelling/components/StartSellingButtonOnHeader'
import { Locale } from '@/i18n/routing'
import { Heart, ShoppingCart } from 'iconsax-react'
import { getTranslations } from 'next-intl/server'
import dynamic from 'next/dynamic'

export default async function UserInfo({ locale }: { locale: Locale }) {
    const t = await getTranslations({ locale })
    const CartHeader = dynamic(
        () => import('@/components/checkout/cart/CartHeader'),
        {
            ssr: false,
            loading: () => (
                <div className={'relative text-[#070707]'}>
                    <ShoppingCart size="1.5rem" variant={'Outline'} />
                </div>
            ),
        }
    )
    const WishlistHeader = dynamic(
        () => import('@/components/wishlist/WishlistHeader'),
        {
            ssr: false,
            loading: () => (
                <div className={'flex flex-row justify-center items-center w-6'}>
                    <Heart variant={'Outline'} />
                </div>
            ),
        }
    )

    const AccountHeader = dynamic(
        () => import('@/components/account/AccountHeader'),
        {
            ssr: false,
            loading: () => (
                <Button className="flex flex-row items-center gap-2 bg-primary-50 font-medium text-primary-600">
                    {t('sign-in')}
                </Button>
            ),
        }
    )

    return (
        <ul className="z-30 my-auto flex h-11 min-w-fit items-center justify-center gap-6">
            <li>
                <CartHeader />
            </li>
            <li>
                <WishlistHeader />
            </li>
            <li>
                <StartSellingButtonOnHeader locale={locale} />
            </li>
            <li>
                <AccountHeader />
            </li>
        </ul>
    )
}

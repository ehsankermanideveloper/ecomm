'use client'

import MobileFeaturedCategories from '@/components/MobileMenu/MobileFeaturedCategories'
import MobileMenu from '@/components/MobileMenu/MobileMenu/MobileMenu'
import SearchInput from '@/components/SearchInput'
import CartIcon from '@/components/cartIcon/CartIcon'
import Modal2 from '@/components/modals/modal2'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import WishlistIcon from '@/components/wishListIcon/wishlistIcon'
import useResponsive from '@/lib/useResponsive'
import { Link, usePathname } from '@/navigation'
import { ArrowRight, More, NoteRemove } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'

export default function MobileHeader({}: { pathname: string }) {
    const router = useRouter()
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const t = useTranslations()
    const refTicket = useRef<HTMLButtonElement>(null)
    const { isDesktop } = useResponsive()

    const mobileMenuNotShowPages = ['dashboard', 'cart', 'checkout']
    const canShowMobileMenu = !mobileMenuNotShowPages.some((item) =>
        pathname.includes(item)
    )

    if (isDesktop) return
    if (!canShowMobileMenu) return null

    return (
        <div className="sticky top-0 z-50 lg:hidden">
            <div className="sticky top-0 z-50 flex flex-col bg-white py-2 lg:hidden">
                <MobileMenu />
                {pathname.includes('product/') ? (
                    <div className="flex w-full items-center justify-between px-4 py-3">
                        <button onClick={() => router.back()}>
                            <ArrowRight size="24" />
                        </button>
                        <div className="flex items-center gap-6">
                            <Link
                                href={'/cart' as any}
                                className="flex items-center justify-center"
                            >
                                <CartIcon />
                            </Link>

                            <Link
                                href={'/dashboard/myList' as any}
                                className="flex items-center justify-center"
                            >
                                <WishlistIcon />
                            </Link>

                            <button onClick={() => setOpen(true)}>
                                <More size="24" className="rotate-90" />
                            </button>
                        </div>

                        <Modal2
                            className="p-0"
                            direction="bottom"
                            open={open}
                            onClose={() => setOpen(false)}
                            trigger={''}
                            component={() => (
                                <div className="flex flex-col gap-1 pb-6">
                                    <span className="text-center text-lg font-bold text-grayscale-950">
                                        {t('more-options')}
                                    </span>

                                    <Separator className="my-2" />

                                    <ModalShareLinkSocial label={t('share')} />

                                    <Button
                                        className="w-full justify-start gap-2 bg-base-white p-3 text-grayscale-950"
                                        onClick={() => {
                                            refTicket.current?.click()
                                            setOpen(false)
                                        }}
                                    >
                                        <NoteRemove size="20" />
                                        <span className="text-sm font-semibold">
                                            {t('Report-This-item')}
                                        </span>
                                    </Button>
                                </div>
                            )}
                        />
                    </div>
                ) : (
                    <div className="my-1 flex flex-row items-center justify-center">
                        <SearchInput />
                        <Link
                            //@ts-ignore
                            href="/dashboard/myList"
                            className="me-4 p-1.5"
                        >
                            <WishlistIcon />
                        </Link>
                    </div>
                )}
            </div>

            <CreateTicket trigger={<button ref={refTicket} hidden></button>} />
            <MobileFeaturedCategories />
        </div>
    )
}

'use client'
import CartIcon from '@/components/cartIcon/CartIcon'
import { MegaMenu } from '@/components/megaMenu'
import MobileFeaturedCategories from '@/components/MobileMenu/MobileFeaturedCategories'
import MobileMenu from '@/components/MobileMenu/MobileMenu/MobileMenu'
import Modal2 from '@/components/modals/modal2'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import SearchInput from '@/components/SearchInput'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import WishlistIcon from '@/components/wishListIcon/wishlistIcon'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Link, usePathname } from '@/navigation'
import { ArrowRight, More, NoteRemove } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { useState, type FC } from 'react'
import HeadUp from './HeadUp'
import { useDispatch } from 'react-redux'
import { showTicket } from '@/redux/ticket/ticketSlice'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'

const Header: FC = ({}) => {
    const pathname = usePathname()
    const dispatch = useDispatch()
    const { isDesktop } = useResponsive()
    const router = useRouter()
    const t = useTranslations()
    const { slug } = useParams()

    const [open, setOpen] = useState<boolean>(false)

    const pathName = usePathname()
    const mobileMenuNotShowPages = ['dashboard', 'cart', 'checkout']
    const canShowMobileMenu =
        mobileMenuNotShowPages.filter((item) => pathName.includes(item))
            .length === 0

    if (pathname.includes('/landing/seller')) {
        return
    }

    return (
        <>
            {isDesktop && (
                <>
                    <HeadUp className="sticky top-0 z-50 w-full border-b border-grayscale-100 bg-white py-4" />
                    <MegaMenu />
                </>
            )}

            <div
                className={cn(
                    'sticky top-0 z-50 hidden w-full flex-col gap-2 bg-white py-2',
                    canShowMobileMenu && 'flex lg:hidden'
                    // mobileMenu && 'pt-20'
                )}
            >
                {canShowMobileMenu && <MobileMenu />}
                {pathname.startsWith('/product/') ? (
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
                                        onClick={(e) => {
                                            dispatch(
                                                showTicket({
                                                    isVisible: true,
                                                    refId: decodeURIComponent(
                                                        slug as string
                                                    ),
                                                    refSubject:
                                                        decodeURIComponent(
                                                            slug as string
                                                        ),
                                                    refType:
                                                        TicketTypeEnum.PRODUCT,
                                                })
                                            )
                                        }}
                                        className="w-full justify-start gap-2 bg-base-white p-3 text-grayscale-950"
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
                    <div className="flex w-full items-stretch">
                        <SearchInput />
                        <Link
                            href={'/dashboard/myList' as any}
                            className="me-4 flex items-center justify-center rounded-lg border p-1.5"
                        >
                            <WishlistIcon />
                        </Link>
                    </div>
                )}
            </div>

            {canShowMobileMenu && (
                <div className="lg:hidden">
                    <MobileFeaturedCategories />
                </div>
            )}
        </>
    )
}
export default Header

import { ReactNode, type FC } from 'react'
import Image from 'next/image'
import ContainerPrimary from '@/components/containers/primary'
import { Heart, ShoppingCart, SearchNormal, User, More } from 'iconsax-react'
import ServerLogoWithText from '@/components/layout/server/ServerLogoWithText'

// کامپوننت Header برای حالت Server-Side
const StaticHeader: FC = () => {
    return (
        <>
            {/* Desktop Header - مشابه HeadUp */}
            <div className="sticky top-0 z-50 w-full border-b border-grayscale-100 bg-white py-4">
                <ContainerPrimary className="flex justify-between gap-2">
                    <div className="flex w-full max-w-[40rem] flex-row justify-start gap-6">
                        <ServerLogoWithText />
                        <div className="relative max-w-md flex-1">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="جستجو در محصولات..."
                                    className="w-full rounded-lg border border-grayscale-200 bg-primary-50 px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    disabled
                                />
                                <SearchNormal
                                    size="20"
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-grayscale-950"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-4">
                            <ShoppingCart
                                size={25}
                                className="hover:text-primary cursor-pointer text-grayscale-950 transition-colors"
                            />
                            <Heart
                                size={25}
                                className="hover:text-primary cursor-pointer text-grayscale-950 transition-colors"
                            />
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 rounded-lg border border-grayscale-200 px-3 py-2">
                                <span className="text-sm font-medium text-grayscale-950">
                                    فروشنده شوید
                                </span>
                            </div>
                            <div className="flex items-center gap-2 rounded-lg border border-primary-100 bg-primary-50 px-3 py-1.5">
                                <span className="text-sm font-medium text-primary-600">
                                    ورود
                                </span>
                            </div>
                        </div>
                    </div>
                </ContainerPrimary>
            </div>

            {/* MegaMenu - مشابه mainLayout */}
            <div className="z-50 w-full border-b border-grayscale-100 bg-[#F5F5F5]">
                <ContainerPrimary className="flex items-center justify-between text-base">
                    <nav className="flex flex-row justify-start gap-6 py-3">
                        <div className="flex items-center gap-2">
                            <div className="flex flex-col gap-1">
                                <div className="h-0.5 w-4 bg-grayscale-950"></div>
                                <div className="h-0.5 w-4 bg-grayscale-950"></div>
                                <div className="h-0.5 w-4 bg-grayscale-950"></div>
                            </div>
                            <span className="text-sm font-medium text-grayscale-950">
                                دسته‌بندی
                            </span>
                        </div>
                    </nav>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-grayscale-600">
                                EN
                            </span>
                        </div>
                    </div>
                </ContainerPrimary>
            </div>

            {/* Mobile Header */}
            <div className="sticky top-0 z-50 hidden w-full flex-col gap-2 bg-white py-2 lg:hidden">
                <div className="flex w-full items-center justify-between px-4">
                    <div className="relative max-w-[calc(100%-100px)] flex-1">
                        <input
                            type="text"
                            placeholder="جستجو..."
                            className="w-full rounded-lg border border-grayscale-200 bg-primary-50 px-4 py-2 pl-10 placeholder:text-grayscale-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            disabled
                        />
                        <SearchNormal
                            size="18"
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-grayscale-950"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <ShoppingCart
                            size={20}
                            className="text-grayscale-950"
                        />
                        <Heart size={20} className="text-grayscale-950" />
                        <User size={20} className="text-grayscale-950" />
                        <More size={20} className="text-grayscale-950" />
                    </div>
                </div>
            </div>
        </>
    )
}

// کامپوننت Footer برای حالت Server-Side
const StaticFooter: FC = () => {
    return (
        <footer>
            {/* Desktop Footer Links - مشابه FooterLinks */}
            <div className="mt-auto hidden lg:block">
                <div className="bg-grayscale-100 py-10">
                    <ContainerPrimary>
                        <div className="flex w-full flex-row justify-between">
                            <div>
                                <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
                                    لینک‌های مفید
                                </h4>
                                <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                                    <li className="hover:text-primary cursor-pointer transition-colors">
                                        حریم خصوصی
                                    </li>
                                    <li className="hover:text-primary cursor-pointer transition-colors">
                                        سیاست تحویل
                                    </li>
                                    <li className="hover:text-primary cursor-pointer transition-colors">
                                        سیاست بازگشت
                                    </li>
                                    <li className="hover:text-primary cursor-pointer transition-colors">
                                        سوالات متداول
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
                                    حساب کاربری
                                </h4>
                                <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                                    <li className="hover:text-primary cursor-pointer transition-colors">
                                        حساب من
                                    </li>
                                    <li className="hover:text-primary cursor-pointer transition-colors">
                                        سفارشات من
                                    </li>
                                    <li className="hover:text-primary cursor-pointer transition-colors">
                                        بازگشت و تعویض
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
                                    شرکت
                                </h4>
                                <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                                    <li className="hover:text-primary cursor-pointer transition-colors">
                                        درباره ما
                                    </li>
                                    <li className="hover:text-primary cursor-pointer transition-colors">
                                        تماس با ما
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
                                    نیاز به کمک دارید؟
                                </h4>
                                <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-grayscale-950">
                                    <li className="flex items-center gap-2">
                                        <span>📞</span>
                                        <span>079-999-9999</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span>📱</span>
                                        <span>واتساپ</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span>✉️</span>
                                        <span>info@4sough.com</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="flex flex-col items-start justify-start gap-4">
                                <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
                                    دانلود اپلیکیشن
                                </h4>
                                <div className="grid grid-cols-1 gap-2">
                                    <button className="w-full gap-3 rounded-lg bg-[#1C2A4F] px-4 py-2 text-sm text-white">
                                        دانلود اندروید
                                    </button>
                                    <button className="w-full gap-3 rounded-lg bg-[#1C2A4F] px-4 py-2 text-sm text-white">
                                        دانلود iOS
                                    </button>
                                </div>
                            </div>
                        </div>
                    </ContainerPrimary>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-auto hidden lg:block">
                <div className="border-t border-grayscale-300 bg-grayscale-200">
                    <ContainerPrimary className="flex flex-row items-center justify-between py-4 text-sm">
                        <div className="flex items-center gap-3">
                            <img src="/footerLogo.png" alt="" />
                            <span>
                                © ۱۴۰۳ فروشگاه چهار سوق - تمامی حقوق محفوظ است
                            </span>
                        </div>
                        <div className="flex items-center">
                            <div className="flex items-center gap-4 border-e border-grayscale-700 px-3 text-grayscale-950">
                                <span>📘</span>
                                <span>📷</span>
                                <span>✈️</span>
                            </div>
                            <div className="px-3">
                                <span>EN</span>
                            </div>
                        </div>
                    </ContainerPrimary>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className="relative flex w-full lg:hidden">
                <div className="flex w-full justify-around border-t bg-white py-2">
                    <div className="flex cursor-pointer flex-col items-center text-grayscale-600">
                        <span className="text-xl">🏠</span>
                        <span className="text-xs">خانه</span>
                    </div>
                    <div className="flex cursor-pointer flex-col items-center text-grayscale-600">
                        <span className="text-xl">🛍️</span>
                        <span className="text-xs">محصولات</span>
                    </div>
                    <div className="flex cursor-pointer flex-col items-center text-grayscale-600">
                        <span className="text-xl">🛒</span>
                        <span className="text-xs">سبد خرید</span>
                    </div>
                    <div className="flex cursor-pointer flex-col items-center text-grayscale-600">
                        <span className="text-xl">👤</span>
                        <span className="text-xs">پروفایل</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

interface StaticMainLayoutProps {
    children: ReactNode
    className?: string
}

const StaticMainLayout: FC<StaticMainLayoutProps> = ({
    children,
    className,
}) => {
    return (
        <div className={`relative ${className || ''}`}>
            <StaticHeader />
            <div className="min-h-screen pb-24 lg:pb-0">{children}</div>
            <StaticFooter />
        </div>
    )
}

export default StaticMainLayout

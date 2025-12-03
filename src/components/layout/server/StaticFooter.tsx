import { type FC } from 'react'
import ContainerPrimary from '@/components/containers/primary'
import {
    Call,
    Whatsapp,
    Sms,
    Clock,
    Android,
    Apple,
    Home,
    SearchStatus,
    ShoppingCart,
    ProfileCircle,
    Facebook,
    Instagram,
    Global,
} from 'iconsax-react'
import Telegram from '@/components/icons/telegram'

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
                                    <li>
                                        <a
                                            href="/policy#privacy"
                                            className="hover:text-primary transition-colors"
                                        >
                                            حریم خصوصی و سیاست‌ها
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="/policy#delivery"
                                            className="hover:text-primary transition-colors"
                                        >
                                            سیاست تحویل
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="/policy#return"
                                            className="hover:text-primary transition-colors"
                                        >
                                            سیاست بازگشت
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="/policy#cancellation"
                                            className="hover:text-primary transition-colors"
                                        >
                                            سیاست لغو سفارش
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="/faq"
                                            className="hover:text-primary transition-colors"
                                        >
                                            سوالات متداول
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
                                    حساب کاربری
                                </h4>
                                <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                                    <li>
                                        <a
                                            href="/dashboard"
                                            className="hover:text-primary transition-colors"
                                        >
                                            حساب کاربری شما
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="/dashboard/order"
                                            className="hover:text-primary transition-colors"
                                        >
                                            سفارش‌های شما
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="/dashboard/order/RETURNED"
                                            className="hover:text-primary transition-colors"
                                        >
                                            بازگشت و تعویض
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
                                    شرکت
                                </h4>
                                <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-[#515151]">
                                    <li>
                                        <a
                                            href="/about-us"
                                            className="hover:text-primary transition-colors"
                                        >
                                            درباره 4Sough
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="/contact-us"
                                            className="hover:text-primary transition-colors"
                                        >
                                            تماس با ما
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
                                    نیاز به کمک
                                </h4>
                                <ul className="mt-4 flex flex-col gap-4 text-sm font-normal text-grayscale-950">
                                    <li className="flex items-center gap-2">
                                        <Call variant="Bold" size={18} />
                                        <a href="tel:+93795000084" dir="ltr">
                                            ( +93 ) 79 500 0084
                                        </a>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Whatsapp variant="Bold" size={18} />
                                        <a
                                            href="https://wa.me/+93795000084"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Chat on WhatsApp"
                                            dir="ltr"
                                        >
                                            ( +93 ) 79 500 0084
                                        </a>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Sms variant="Bold" size={18} />
                                        <a href="mailto:support@4sough.com">
                                            support@4sough.com
                                        </a>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Clock variant="Bold" size={18} />
                                        <span>
                                            شنبه تا پنجشنبه، ۹ صبح -۴ عصر
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            <div className="flex flex-col items-start justify-start gap-4">
                                <h4 className="relative flex items-center font-bold text-primary-600 before:absolute before:-start-2 before:h-4 before:w-1 before:bg-[#0079CE]">
                                    دانلود اپلیکیشن‌ها
                                </h4>
                                <div className="grid grid-cols-1 gap-2">
                                    <button className="flex h-10 w-full items-center gap-3 rounded-lg bg-[#1C2A4F] px-4 py-2 text-sm text-white">
                                        دانلود برای اندروید
                                        <Android size={18} variant="Bold" />
                                    </button>
                                    <button className="flex h-10 w-full items-center justify-center gap-3 rounded-lg bg-[#1C2A4F] px-4 py-2 text-sm text-white">
                                        دانلود برای iOS
                                        <Apple size={18} variant="Bold" />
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
                                کپی‌رایت © 2025 4Sough. تمامی حقوق محفوظ است.
                            </span>
                        </div>
                        <div className="flex items-center">
                            <div className="flex items-center gap-4 border-e border-grayscale-700 px-3 text-grayscale-950">
                                <a
                                    href="https://www.instagram.com"
                                    target="_blank"
                                >
                                    <Instagram size={20} variant="Bold" />
                                </a>
                                <a
                                    href="https://www.facebook.com"
                                    target="_blank"
                                >
                                    <Facebook size={20} variant="Bold" />
                                </a>
                                <a href="https://t.me" target="_blank">
                                    <Telegram />
                                </a>
                            </div>
                            <div className="flex items-center gap-2 px-3">
                                <span>دری</span>
                                <Global variant="Outline" size={20} />
                            </div>
                        </div>
                    </ContainerPrimary>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className="relative flex w-full lg:hidden">
                <ul
                    className="fixed bottom-0 z-[49] flex h-20 w-full flex-row-reverse items-start justify-around bg-[#fff] px-1 pt-4 text-[#797979]"
                    style={{
                        boxShadow: '0 -4px 4px 0 rgba(208,208,208, 0.25)',
                    }}
                >
                    <a href="/dashboard">
                        <li className="flex flex-col items-center justify-center gap-2">
                            <ProfileCircle
                                variant="Outline"
                                className="h-6 w-6"
                            />
                            <span className="text-sm">حساب</span>
                        </li>
                    </a>
                    <a href="/cart">
                        <li className="flex flex-col items-center justify-center gap-2">
                            <ShoppingCart
                                variant="Outline"
                                className="h-6 w-6"
                            />
                            <span className="text-sm">سبد خرید</span>
                        </li>
                    </a>
                    <a href="/category-mobile">
                        <li className="flex flex-col items-center justify-center gap-2">
                            <SearchStatus
                                variant="Outline"
                                className="h-6 w-6"
                            />
                            <span className="text-sm">دسته‌بندی</span>
                        </li>
                    </a>
                    <a href="/">
                        <li className="flex flex-col items-center justify-center gap-2">
                            <Home variant="Outline" className="h-6 w-6" />
                            <span className="text-sm">خانه</span>
                        </li>
                    </a>
                </ul>
            </div>
        </footer>
    )
}

export default StaticFooter

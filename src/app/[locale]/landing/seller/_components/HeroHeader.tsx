'use client'
import ContainerPrimary from '@/components/containers/primary'
import Logo from '@/components/logo/logo'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import { ArrowDown, TruckFast } from 'iconsax-react'
import DrawerMenu from './DrawerMenu'
import LightShape from './LightShape'
import RegisterButton from './RegisterButton'

export default function HeroHeader() {
    const router = useRouter()
    const classBox =
        'relative md:max-w-[217px] bg-white/10 backdrop-blur-lg rounded-[20px] border border-white/5 p-4'
    const after =
        'after:absolute after:h-[173px] after:w-full after:bg-transparent after:backdrop-blur-lg after:bg-gradient-to-b after:from-transparent after:to-white/5 after:bottom-full after:rounded-[20px] lg:after:my-5 xl:after:my-11 after:hidden lg:after:block after:start-0'
    const before =
        'before:absolute before:h-[173px] before:w-full before:bg-transparent before:backdrop-blur-lg before:bg-gradient-to-t before:from-transparent before:to-white/5 before:top-full before:rounded-[20px]  lg:before:my-5 xl:before:my-11 before:overflow-hidden before:hidden lg:before:block before:start-0'

    const textGradient =
        'bg-gradient-to-r from-white via-[#B5CAF1] to-white bg-clip-text text-transparent'

    const styleParagraph: React.CSSProperties = {
        backgroundImage:
            'linear-gradient(133deg, rgba(255,255,255,0.20) -23.25%, rgba(132,124,229,0.00) 99.51%)',
        boxShadow: '-1px -1px 0 rgba(255, 255, 255, 0.25)',
        fontWeight: '700',
        padding: '4px 8px',
        borderRadius: '12px',
        position: 'relative',
        zIndex: 1,
        overflow: 'hidden',
    }

    const handleLogin = () => {
        router.push({
            pathname: '/auth',
        })
    }

    return (
        <div
            id="home"
            className="relative w-full rounded-b-[32px] bg-gradient-to-b from-primary-600 to-[#2E52B2]"
        >
            {/*  Landing lights  */}
            <LightShape />

            {/*  Landing content  */}
            <VerticalLine className="left-3 lg:left-[10%]" />
            <VerticalLine className="left-5 lg:left-[10.5%]" />

            <VerticalLine className="right-3 lg:right-[10%]" />
            <VerticalLine className="right-5 lg:right-[10.5%]" />

            <ContainerPrimary className="relative !max-w-[79rem] px-5">
                <header className="flex grid-cols-3 items-start justify-between py-10 md:grid">
                    <div className="flex items-center justify-start">
                        <DrawerMenu className="me-5 md:hidden" />
                        <Logo
                            type="white"
                            className="h-9 w-[114px] md:h-12 md:w-[152px]"
                        />
                    </div>
                    <ul className="mx-auto hidden items-center justify-center gap-10 rounded-full bg-white/10 px-6 text-base font-medium text-white backdrop-blur-lg md:flex">
                        <li className="py-3">
                            <a href="#home">خانه</a>
                        </li>
                        <li className="py-3">
                            <a href="#faq">سوالات متداول</a>
                        </li>
                        <li className="py-3">
                            <a href="#">آموزش</a>
                        </li>
                    </ul>
                    <div className="flex justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            className="rounded-xl bg-transparent text-white"
                            onClick={handleLogin}
                        >
                            ورود به پنل
                        </Button>
                    </div>
                </header>

                {/* description */}
                <div className="relative z-10 pb-10 pt-5 text-center">
                    <div className="flex items-center gap-5">
                        {/* line */}
                        <div className="flex h-px flex-1 bg-gradient-to-l from-transparent from-20% via-white/30 to-white/50" />
                        <p
                            className={cn(
                                'text-center text-xl font-black leading-loose md:text-[40px]',
                                textGradient
                            )}
                        >
                            فروش بیشتر را شروع کنید!
                        </p>
                        {/* line */}
                        <div className="flex h-px flex-1 bg-gradient-to-r from-transparent from-20% via-white/30 to-white/50" />
                    </div>
                    <div className="">
                        <p
                            className={cn(
                                'text-center text-xl font-bold md:text-[40px] md:leading-relaxed',
                                textGradient
                            )}
                        >
                            فروش آســان و ســریع با پنل فروشندگان
                        </p>
                        <p className="mt-4 text-center text-xs font-normal text-white lg:text-lg">
                            مدیریت محصولات، سفارش‌ها و درآمد در یک پنل ساده و
                            کاربرپسند
                        </p>
                    </div>
                    {/* buttons */}
                    <div className="mt-10 flex items-center justify-center gap-6">
                        <RegisterButton title="ثبت نام رایگان" />
                        <Button
                            type="button"
                            variant="outline"
                            className="rounded-xl px-4 py-2 text-white"
                        >
                            پشتیبانی
                        </Button>
                    </div>
                </div>

                <div className="relative z-0 mx-auto grid grid-cols-1 gap-7 px-2 pb-6 text-white md:-mt-40 md:max-w-max md:grid-cols-3 md:px-0 md:pb-28 md:pt-52 xl:grid-cols-4 xl:gap-11">
                    <div className={cn(classBox, after, before, 'space-y-3')}>
                        <img
                            alt=""
                            src="/icons/users-white.svg"
                            className="h-10 w-10"
                        />
                        <p style={styleParagraph}>مدیریت مشتریان</p>
                        <p className="text-sm font-normal">
                            با سیستم مدیریت مشتری، بازار و مخاطب هدف‌تان را
                            بشناسید تا فروش بیشتری داشته‌باشید.
                        </p>
                    </div>
                    <div className={cn(classBox, after, before, 'space-y-3')}>
                        <img
                            alt=""
                            src="/icons/box-white.svg"
                            className="h-10 w-10"
                        />
                        <p style={styleParagraph}>مدیریت محصولات</p>
                        <p className="text-sm font-normal">
                            با داشبورد هوشمند چهارسوق تمامی محصولات فروشگاه خود
                            را مدیریت کنید.
                        </p>
                    </div>
                    <div className={cn(classBox, after, before, 'space-y-3')}>
                        <TruckFast
                            size={40}
                            variant="Bulk"
                            className="text-white"
                        />
                        <p style={styleParagraph}>مدیریت قاصد</p>
                        <p className="text-sm font-normal">
                            با سرویس قاصد در سریع‌ترین زمان ممکن، مرسوله را برای
                            مشتری ارسال کنید.
                        </p>
                    </div>
                    <div className={cn(classBox, after, before, 'space-y-3')}>
                        <img
                            alt=""
                            src="/icons/pie-chart-white.svg"
                            className="h-10 w-10"
                        />
                        <p style={styleParagraph}>مدیریت درآمد</p>
                        <p className="text-sm font-normal">
                            با داشبورد هوشمند چهارسوق درآمد ماهانه خود را مدیریت
                            کنید و یک حسابدار داشته باشید.
                        </p>
                    </div>
                </div>

                <a
                    href="#seller-section"
                    type="button"
                    className="absolute -bottom-2 left-1/2 hidden h-11 w-11 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md md:flex"
                >
                    <ArrowDown size={24} className="text-grayscale-950" />
                </a>
            </ContainerPrimary>
        </div>
    )
}

function VerticalLine({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                'absolute top-1/2 z-10 min-h-[90vh] w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/50 to-transparent',
                className
            )}
        ></div>
    )
}

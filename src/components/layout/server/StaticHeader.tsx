import { type FC } from 'react'
import { Button } from '@/components/ui/button'
import ContainerPrimary from '@/components/containers/primary'
import {
    Heart,
    ShoppingCart,
    SearchNormal,
    User,
    More,
    ArrowRight,
    Global,
    HambergerMenu,
} from 'iconsax-react'
import ServerLogoWithText from './ServerLogoWithText'

// کامپوننت Header برای حالت Server-Side
const StaticHeader: FC = () => {
    return (
        <>
            {/* Desktop Header - مشابه HeadUp */}
            <div className="sticky top-0 z-50 hidden w-full border-b border-grayscale-100 bg-white py-4 lg:block">
                <ContainerPrimary className="flex justify-between gap-2">
                    <div className="flex w-full max-w-[40rem] flex-row justify-start gap-6">
                        <ServerLogoWithText link={false} />
                        <div className="relative w-full lg:m-auto lg:max-w-[30rem]">
                            <form className="my-auto flex h-10 w-full flex-row items-center justify-start gap-2 rounded-[0.5rem] bg-primary-50 px-3 py-2">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <path
                                        d="M18.75 18.75L15.4404 15.4464M15.4404 15.4464C16.5227 14.3656 17.1923 12.8716 17.1923 11.2212C17.1923 7.92338 14.5189 5.25 11.2212 5.25C7.92338 5.25 5.25 7.92338 5.25 11.2212C5.25 14.5189 7.92338 17.1923 11.2212 17.1923C12.8685 17.1923 14.36 16.5252 15.4404 15.4464Z"
                                        stroke="#070707"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <input
                                    className="h-10 w-full truncate bg-transparent placeholder:text-xs hover:bg-transparent focus:outline-none lg:placeholder:text-base"
                                    placeholder="هر چیزی را در فروشگاه آنلاین چهارسوق جستجو کنید"
                                    disabled
                                />
                            </form>
                        </div>
                    </div>

                    <ul className="z-30 my-auto flex h-11 min-w-fit items-center justify-center gap-6">
                        <li>
                            <div className="flex h-6 w-6 items-center justify-center">
                                <ShoppingCart
                                    size={25}
                                    className="text-grayscale-950"
                                />
                            </div>
                        </li>
                        <li>
                            <div className="flex h-6 w-6 items-center justify-center">
                                <Heart
                                    size={25}
                                    className="text-grayscale-950"
                                />
                            </div>
                        </li>
                        <li>
                            <Button
                                variant="outline"
                                className="border-grayscale-200 text-grayscale-950"
                            >
                                فروشنده شوید
                            </Button>
                        </li>
                        <li>
                            <Button
                                variant="outline"
                                className="border-grayscale-200 bg-primary-50 text-primary-600"
                            >
                                ورود
                            </Button>
                        </li>
                    </ul>
                </ContainerPrimary>
            </div>

            {/* MegaMenu - مشابه mainLayout */}
            <div className="z-50 hidden w-full border-b border-grayscale-100 bg-[#F5F5F5] lg:block">
                <ContainerPrimary className="flex items-center justify-between text-base">
                    <nav className="flex flex-row justify-start gap-6 py-2">
                        <div className="flex items-center gap-2">
                            <HambergerMenu className="h-6 w-6" />
                            <span className="text-base font-normal text-grayscale-950">
                                دسته‌بندی
                            </span>
                        </div>
                    </nav>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">دری</span>
                            <Global variant="Outline" size={20} />
                        </div>
                    </div>
                </ContainerPrimary>
            </div>

            {/* Mobile Header */}
            <div className="sticky top-0 z-50 w-full flex-col gap-2 bg-white py-2 lg:hidden">
                <div className="flex w-full items-center justify-between px-4 py-3">
                    <button>
                        <ArrowRight size="24" />
                    </button>
                    <div className="flex items-center gap-6">
                        <div className="relative inline-block w-6">
                            <ShoppingCart
                                size={24}
                                className="text-grayscale-950"
                            />
                        </div>
                        <div className="relative inline-block w-6">
                            <Heart size={24} className="text-grayscale-950" />
                        </div>
                        <button>
                            <More
                                size="24"
                                className="rotate-90 text-grayscale-950"
                            />
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default StaticHeader

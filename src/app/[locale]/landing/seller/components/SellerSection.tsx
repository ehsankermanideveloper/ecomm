'use client'
import ContainerPrimary from '@/components/containers/primary'

export default function SellerSection() {
    const cardItems = [
        {
            icon: '/icons/cart-3.svg',
            title: 'بزرگ‌ترین فروشگاه اینترنتی',
            description: '۱۴۹ کالا در ۱۷ دسته‌بندی مختلف در چهارسوق',
        },
        {
            icon: '/icons/clock-circle.svg',
            title: 'ثبت نام آسان و سریع',
            description: 'ثبت فروشگاه در کمتر از  یک روز!',
        },
        {
            icon: '/icons/bank-note.svg',
            title: 'بازپرداخت سریع',
            description: 'بازپرداخت سریع و کمیسیون منصفانه',
        },
        {
            icon: '/icons/hourglass.svg',
            title: 'فروش ۲۴ ساعته',
            description:
                'فروش بدون تعطیلی در تمام روزهای هفته و ساعات شبانه‌روز',
        },
    ]
    return (
        <div id="seller-section">
            <ContainerPrimary className="relative !max-w-[79rem] space-y-16 text-grayscale-950">
                <h2 className="text-center text-base font-medium md:pt-10">
                    چرا در چهارسوق فروشنده شویم؟
                </h2>

                <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
                    {cardItems?.map((item, index) => (
                        <div
                            className="flex flex-col items-center justify-center gap-2"
                            key={index}
                        >
                            <img src={item.icon} alt="" />
                            <h3 className="text-center text-base font-medium">
                                {item.title}
                            </h3>
                            <p className="text-center font-medium text-grayscale-800">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </ContainerPrimary>
        </div>
    )
}

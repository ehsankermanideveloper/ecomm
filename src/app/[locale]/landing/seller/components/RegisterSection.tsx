'use client'
import ContainerPrimary from '@/components/containers/primary'
import RegisterButton from './RegisterButton'

export default function RegisterSection() {
    const listItems = [
        {
            title: 'پر کردن فرم اولیه',
            description: 'اطلاعات شناسایی را وارد کنید تا ثبت‌نام آغاز شود.',
        },
        {
            title: 'تماس تیم چهارسوق با فروشنده',
            description:
                'کارشناسان ما برای تکمیل اطلاعات و راهنمایی با شما تماس می‌گیرند.',
        },
        {
            title: 'آموزش پنل و اضافه کردن کالاها',
            description:
                'نحوه استفاده از پنل فروشندگان و روش ثبت کالاها را یاد می‌گیرید.',
        },
        {
            title: 'شروع فروش',
            description:
                'پس از تأیید، فروش محصولات شما در چهارسوق آغاز خواهدشد.',
        },
    ]
    return (
        <div className="px-4 lg:px-0">
            <ContainerPrimary className="relative z-10 flex !max-w-[79rem] flex-col items-center justify-between gap-10 rounded-[20px] bg-[linear-gradient(249.84deg,_#F0F7FE_14.61%,_#DEEBFB_75.58%)] px-6 py-10 md:flex-row md:px-20 md:py-10">
                <div className="absolute left-1/2 top-0 z-0 h-4 w-[92%] -translate-x-1/2 -translate-y-full rounded-t-full bg-[#DEEBFB]" />
                <div className="space-y-10">
                    <h3 className="flex flex-col gap-1 text-2xl font-medium text-grayscale-950">
                        مراحل ثبت نام
                        <div className="h-px w-56 bg-[linear-gradient(-270deg,rgba(238,246,254,0.02)_0%,#000000_100%)]" />
                    </h3>

                    <div className="flex flex-col gap-6">
                        {listItems?.map((item, index) => (
                            <div
                                key={`register-item-${index}`}
                                className="flex items-start gap-5"
                            >
                                <div className="relative flex h-[34px] w-[26px] items-center justify-center rounded-full border border-[#737780] pt-1 text-grayscale-950">
                                    {index + 1}
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-xl font-normal text-grayscale-950">
                                        {item.title}
                                    </h4>
                                    <p className="text-base font-normal text-grayscale-700">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-start gap-4">
                        <RegisterButton
                            title="شروع ثبت نام"
                            className="mx-4 flex-grow md:mx-0 md:w-[440px] md:flex-grow-0"
                        />
                    </div>
                </div>

                <div className="hidden md:block">
                    <img src="/landing/register.png" alt="register" />
                </div>
            </ContainerPrimary>
        </div>
    )
}

'use client'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import RegisterButton from './RegisterButton'
import ContainerPrimary from '@/components/containers/primary'

export default function FaqSection() {
    const faqs = [
        {
            title: 'برای ثبت نام فروشندگان چه مدارکی نیاز است؟',
            content:
                'ثبت‌نام فروشندگان به اصل مدارک شناسایی شامل تذکره یا پاسپورت برای انجام فرآیند احراز هویت نیاز دارد.',
        },
        {
            title: 'چطور محصولاتم را وارد سایت چهارسوق کنم؟',
            content:
                'وارد پنل فروشنده شوید. از قسمت «Product Management» گزینه اضافه کردن محصول را انتخاب کنید. دسته‌بندی (مثلا لوازم‌تحریر) و نوع محصول (ساده/ دارای انواع) را انتخاب کنید. بعد اسم، برند و توضیحات کالا را وارد کنید. در قسمت مشخصات، وزن، ابعاد، قیمت و تعداد موجودی را درج کنید. سپس عکس محصول را بارگذاری کنید و گزینه «publish» را بزنید.',
        },
        {
            title: 'هزینه ارسال سفارش‌ها برعهده چه کسی است؟',
            content:
                'هزینه ارسال که براساس وزن کالا و مسافت محاسبه می‌شود، برعهده مشتری است.',
        },
        {
            title: 'چطور رمز عبورم را بازیابی کنم؟',
            content:
                'روی گزینه «فراموشی رمز عبور» کلیک و بعد از وارد کردن ایمیل، مراحل راهنما را دنبال کنید.',
        },
        {
            title: 'همکاری با چهارسوق چه مزایایی دارد؟',
            content:
                'چهارسوق، بزرگ‌ترین فروشگاه اینترنتی کشور است؛ ثبت فروشگاه در آن بسیار آسان و سریع است و کمتر از یک روز زمان می‌برد. در چهارسوق، فروش 24ساعته است و هیچ‌‎وقت تعطیل نمی‌شود و میزان کمیسیون به‌شیوه منصفانه محاسبه می‌شود.',
        },
    ]
    return (
        <div id="faq">
            <ContainerPrimary className="relative flex !max-w-[79rem] flex-col items-center justify-between gap-10 md:flex-row">
                <div className="flex w-full flex-col gap-6 md:w-[630px]">
                    <h2 className="text-2xl font-medium text-[#333740]">
                        سوالات متداول
                    </h2>
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full space-y-6"
                    >
                        {faqs.map((faq, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index + 1}`}
                                className="rounded-2xl border px-4 text-[#4B4D4E]"
                            >
                                <AccordionTrigger className="text-start">
                                    {faq.title}
                                </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 text-balance">
                                    <p>{faq.content}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
                <div className="flex max-w-[407px] flex-col items-center justify-center">
                    <img src="/landing/faq.png" alt="faq" />
                    <div className="mt-14 w-full space-y-4">
                        <p className="text-xl font-semibold text-[#333740]">
                            سوالی داری؟ از پشتیبانی چهارسوق بپرس!
                        </p>

                        <RegisterButton title="پشتیبانی" className="w-full" />
                    </div>
                </div>
            </ContainerPrimary>
        </div>
    )
}

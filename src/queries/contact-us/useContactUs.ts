import { useEffect } from 'react'

import useLocale from '@/hooks/useLocale'
import { useState } from 'react'

const fa = {
    title: 'بیایید با هم  <span style="color:#4a8ce7;">تماس </span>بگیریم',
    description:
        'آیا یک سوال دارید یا به کمک نیاز دارید؟ از طریق ایمیل، تلیفون، یا فورم تماس ذیل با ما تماس بگیرید. ما مشتاق کمک به شما هستیم.',
    popularInquiries: 'پرسش های محبوب',
    popularInquiriesDescription: `ما بشکل دوامدار تلاش میکنیم تا خود را بیان کنیم و رویاهای خود را تحقق بخشیم.`,
    popularInquiriesItem: [
        {
            title: 'ارسال سفارش و پیگیری آن',
            description: `شما می‌توانید با مراجعه به صفحه محصولات، محصول موردنظر خود را انتخاب و به سبد خرید اضافه کنید. سپس با تکمیل اطلاعات و پرداخت، سفارش خود را نهایی کنید. برای پیگیری سفارش، به بخش «پیگیری سفارش» در حساب کاربری خود مراجعه نمایید.`,
        },
        {
            title: 'روش‌های پرداخت',
            description: `ما از پرداخت آنلاین از طریق کارت‌های بانکی پشتیبانی می‌کنیم. همچنین می‌توانید در صورت نیاز، از روش پرداخت در محل برای برخی مناطق استفاده کنید. برای اطلاعات بیشتر، به صفحه روش‌های پرداخت مراجعه نمایید.`,
        },
        // {
        //     title: 'شرایط بازگشت کالا',
        //     description: ` در صورت وجود مشکل در محصول، می‌توانید تا ۷ روز پس از دریافت کالا درخواست بازگشت یا تعویض ثبت کنید. لطفاً شرایط و ضوابط بازگشت کالا را در صفحه «سیاست بازگشت کالا» مطالعه کنید.`,
        // },
    ],
}

const ps = {
    title: 'اجازه راکړئ چې <span style="color:#4a8ce7;">ټچ کړئ!</span>',
    description:
        'پوښتنه لرئ یا مرستې ته اړتیا لرئ؟ موږ ته د بریښنالیک، تلیفون، یا لاندې د اړیکو فورمې له لارې اړیکه ونیسئ. موږ ستاسو سره مرستې ته لیواله یو.',
    popularInquiries: 'مشهورې پوښتنې',
    popularInquiriesDescription: `موږ په دوامداره توګه هڅه کوو چې خپل ځان څرګند کړو او خپل خوبونه رښتیا کړو.`,
    popularInquiriesItem: [
        {
            title: 'د فرمایش ثبت او تعقیب',
            description:
                "تاسو کولی شئ د محصولاتو پاڼې ته لاړ شئ، خپل خوښ محصول وټاکئ او په سبد کې یې اضافه کړئ. بیا، خپل معلومات بشپړ کړئ او تادیه وکړئ تر څو فرمایش نهایی شي. د فرمایش د تعقیب لپاره، مهرباني وکړئ د خپل حساب 'د فرمایش تعقیب' برخه ته لاړ شئ.",
        },
        {
            title: 'د تادیې میتودونه',
            description:
                'موږ د بانکي کارتونو له لارې آنلاین تادیه ملاتړ کوو. تاسو همدارنګه کولی شئ د اړتیا په صورت کې، د ځینو سیمو لپاره د تحویل پر مهال تادیه (COD) وکاروئ. د نورو معلوماتو لپاره، مهرباني وکړئ د تادیې میتودونو پاڼې ته لاړ شئ.',
        },
        // {
        //     title: 'د محصول د بیرته راستنیدو شرایط',
        //     description:
        //         "که محصول کومه ستونزه ولري، تاسو کولی شئ د ترلاسه کولو څخه ۷ ورځې دننه د بیرته راستنیدو یا تبادلې غوښتنه وکړئ. مهرباني وکړئ د 'د بیرته راستنیدو پالیسۍ' پاڼې ته لاړ شئ او شرایط ولولئ.",
        // },
    ],
}

const en = {
    title: `Lets Get in <span style="color:#4a8ce7;">Touch!</span>`,
    description:
        "Have a question or need assistance? Reach out to us via email, phone, or the contact form below. We're eager to assist you.",
    popularInquiries: 'Popular Inquiries',
    popularInquiriesDescription: `We're constantly trying to express ourselves and actualize our dreams.`,
    popularInquiriesItem: [
        {
            title: 'Order Placement and Tracking',
            description:
                "You can visit the product page, select your desired item, and add it to the cart. Then, complete your information and payment to finalize your order. To track your order, go to the 'Order Tracking' section in your user account.",
        },
        {
            title: 'Payment Methods',
            description:
                'We support online payments via bank cards. You can also use cash on delivery (COD) for certain areas if needed. For more details, please visit the Payment Methods page.',
        },
        // {
        //     title: 'Return Policy',
        //     description:
        //         "If there is an issue with the product, you can request a return or exchange within 7 days of receiving the item. Please read the terms and conditions on the 'Return Policy' page.",
        // },
    ],
}

export default function useContactUs() {
    const { locale } = useLocale()
    const [data, setData] = useState<any>({})

    useEffect(() => {
        switch (locale?.localeCode) {
            case 'fa-AF':
                setData(fa)
                break
            case 'ps':
                setData(ps)
                break

            case 'en':
                setData(en)
                break
        }
    }, [locale])

    return data as typeof data
}

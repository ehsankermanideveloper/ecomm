import { LocaleCode } from '@/hooks/useLocale'

const fa = {
    title: 'با ما  <span style="color:#4c61FF;">تماس </span>بگیرید',
    description:
        'سوالی دارید یا نیاز به راهنمایی دارید؟ از طریق ایمیل، تلفن یا فرم تماس زیر با ما در ارتباط باشید. تیم ما همیشه آماده پاسخ‌گویی و همراهی با شماست.',
    popularInquiries: 'سوالات پرتکرار',
    popularInquiriesDescription:
        'در ادامه پاسخ برخی از سوالات پرتکرار را خواهید یافت. اگر سوال شما اینجا نیست، خوشحال می‌شویم از طریق فرم تماس راهنمایی‌تان کنیم',
    popularInquiriesItem: [
        {
            title: 'ارسال سفارش و پیگیری آن',
            description: `برای خرید، به صفحه محصولات بروید، کالاهای موردنظرتان را به سبد اضافه کنید و پس از تکمیل اطلاعات و پرداخت، سفارش خود را نهایی نمایید.`,
        },
        {
            title: 'روش‌های پرداخت',
            description: `در حال حاضر، پرداخت‌ها از دو روش
۱. پرداخت در محل برای برخی مناطق 
۲. واریز به حساب بانکی و ارسال رسید (فیش) پرداخت 

انجام می‌شوند.`,
        },
        // {
        //     title: 'شرایط بازگشت کالا',
        //     description: ` در صورت وجود مشکل در محصول، می‌توانید تا ۷ روز پس از دریافت کالا درخواست بازگشت یا تعویض ثبت کنید. لطفاً شرایط و ضوابط بازگشت کالا را در صفحه «سیاست بازگشت کالا» مطالعه کنید.`,
        // },
    ],
}

const ps = {
    title: 'له موږ سره <span style="color:#4c61FF;">اړیکه</span> ونیسئ',
    description:
        'کومه پوښتنه لرئ یا مرستې ته اړتیا لرئ؟ له موږ سره د ایمیل، ټیلیفون یا لاندې د اړیکې فورم له لارې اړیکه ونیسئ. زموږ ټیم تل ستاسو د پوښتنو ځواب ویلو او مرستې لپاره چمتو دی.',
    popularInquiries: 'اکثر پوښتنې',
    popularInquiriesDescription:
        'دلته به د ځینو معمول پوښتنو ځوابونه پیدا کړئ. که ستاسو پوښتنه دلته نه وي، موږ به خوښ شو چې د اړیکې فورم له لارې تاسو ته لارښوونه وکړو.',
    popularInquiriesItem: [
        {
            title: 'د فرمایش ثبت او تعقیب',
            description: `د پیرودلو لپاره، د محصولاتو پاڼې ته لاړ شئ، خپلې خوښې توکي په سبد کې واچوئ، او د معلوماتو د بشپړولو او پیسو ورکولو وروسته، خپله غوښتنه تایید کړئ.`,
        },
        {
            title: 'د تادیې میتودونه',
            description: `په اوسني وخت کې، پیسې په دوه طریقو ورکول کیدی شي:
۱. د ځینو سیمو لپاره د تحویلي پر مهال نغدي پیسې ورکول 
۲. بانکي حساب ته پیسې انتقالول او د رسید (فیش) استول`,
        },
        // {
        //     title: 'د محصول د بیرته راستنیدو شرایط',
        //     description:
        //         "که محصول کومه ستونزه ولري، تاسو کولی شئ د ترلاسه کولو څخه ۷ ورځې دننه د بیرته راستنیدو یا تبادلې غوښتنه وکړئ. مهرباني وکړئ د 'د بیرته راستنیدو پالیسۍ' پاڼې ته لاړ شئ او شرایط ولولئ.",
        // },
    ],
}

const en = {
    title: 'Contact <span style="color:#4c61FF;">Us</span>',
    description:
        'Have a question or need assistance? Get in touch with us via email, phone, or the contact form below. Our team is always ready to respond and assist you.',
    popularInquiries: 'Frequently Asked Questions',
    popularInquiriesDescription:
        'Below you will find answers to some of the most frequently asked questions. If your question is not listed here, we would be happy to assist you through our contact form.',
    popularInquiriesItem: [
        {
            title: 'Order Placement and Tracking',
            description: `To make a purchase, go to the products page, add your desired items to the cart, and finalize your order after completing the information and payment.`,
        },
        {
            title: 'Payment Methods',
            description: `Currently, payments can be made through two methods:

1. Cash on delivery (COD) for selected areas 

2. Bank transfer with submission of the payment receipt`,
        },
        // {
        //     title: 'Return Policy',
        //     description:
        //         "If there is an issue with the product, you can request a return or exchange within 7 days of receiving the item. Please read the terms and conditions on the 'Return Policy' page.",
        // },
    ],
}

export default function getContactUsData(locale: LocaleCode) {
    switch (locale) {
        case 'fa-AF':
            return fa
        case 'ps':
            return ps

        case 'en':
            return en
    }
}

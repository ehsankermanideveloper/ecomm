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
            title: 'به کمک نیاز دارید؟',
            description:
                'برای یافتن پاسخ به سوالات معمول، استفاده از چت آنلاین ما و موارد دیگر به مرکز کمکی Bsla.shop مراجعه کنید. شما همچنان میتوانید با تیم خدمات مشتری ما تماس بگیرید. برای حمایت از کلب سام، لطفاً به مرکز کمک مراجعه کنید.',
        },
        {
            title: 'رسانه ها و خبرنگاران',
            description:
                'برای یافتن پاسخ به سوالات معمول، استفاده از چت آنلاین ما و موارد دیگر به مرکز کمکی Bsla.shop مراجعه کنید. شما همچنان میتوانید با تیم خدمات مشتری ما تماس بگیرید. برای حمایت از کلب سام، لطفاً به مرکز کمک مراجعه کنید.',
        },
        {
            title: 'تهیه کنندگان',
            description:
                'برای یافتن پاسخ به سوالات معمول، استفاده از چت آنلاین ما و موارد دیگر به مرکز کمکی Bsla.shop مراجعه کنید. شما همچنان میتوانید با تیم خدمات مشتری ما تماس بگیرید. برای حمایت از کلب سام، لطفاً به مرکز کمک مراجعه کنید.',
        },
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
            title: 'مرستې ته اړتیا لرئ؟',
            description:
                'د عامو پوښتنو ځوابونو موندلو لپاره د Bsla.shop مرستې مرکز څخه لیدنه وکړئ، زموږ آنلاین چیٹ وکاروئ او نور ډیر څه. تاسو کولی شئ زموږ د پیرودونکي خدماتو ټیم سره هم اړیکه ونیسئ. د سام د کلب ملاتړ لپاره، مهرباني وکړئ د مرستې مرکز ته مراجعه وکړئ.',
        },
        {
            title: 'رسنۍ او خبریالان',
            description:
                'د عامو پوښتنو ځوابونو موندلو لپاره د Bsla.shop مرستې مرکز څخه لیدنه وکړئ، زموږ آنلاین چیٹ وکاروئ او نور ډیر څه. تاسو کولی شئ زموږ د پیرودونکي خدماتو ټیم سره هم اړیکه ونیسئ. د سام د کلب ملاتړ لپاره، مهرباني وکړئ د مرستې مرکز ته مراجعه وکړئ.',
        },
        {
            title: 'عرضه کوونکي',
            description:
                'د عامو پوښتنو ځوابونو موندلو لپاره د Bsla.shop مرستې مرکز څخه لیدنه وکړئ، زموږ آنلاین چیٹ وکاروئ او نور ډیر څه. تاسو کولی شئ زموږ د پیرودونکي خدماتو ټیم سره هم اړیکه ونیسئ. د سام د کلب ملاتړ لپاره، مهرباني وکړئ د مرستې مرکز ته مراجعه وکړئ.',
        },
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
            title: 'Need Help?',
            description:
                "Visit the Bsla.shop Help Center to find answers to common questions, use our online chat and more. You may also contact our customer services team. For Sam's Club support, please visit Help Center.",
        },
        {
            title: 'Media adn Journalists',
            description:
                "Visit the Bsla.shop Help Center to find answers to common questions, use our online chat and more. You may also contact our customer services team. For Sam's Club support, please visit Help Center.",
        },
        {
            title: 'Suppliers',
            description:
                "Visit the Bsla.shop Help Center to find answers to common questions, use our online chat and more. You may also contact our customer services team. For Sam's Club support, please visit Help Center.",
        },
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

import useLocale from '@/hooks/useLocale'
import { useEffect, useState } from 'react'

const fa = {
    title: 'سوالات متداول',
    description:
        'لطفاً مشکلات مربوط به سفارش خود را از طریق فرم تماس گزارش دهید. مشکلات سفارش در فرم زیر رسیدگی نخواهد شد.',
    answerQuestion: 'آیا پاسخ یا سوال خود را نیافتید؟',
    call: 'تماس بگیرید',
    sendMessage: 'پیام بفرستید',
    contactUsForm: 'فرم تماس با ما',
    faq: [
        {
            title: 'پرداخت در محل',
            description:
                'طراحان سایت هنگام طراحی قالب سایت معمولا با این موضوع رو برو هستند که محتوای اصلی صفحات آماده نیست. در نتیجه طرح کلی دید درستی به کار فرما نمیدهد. اگر طراح بخواهد دنبال متن های مرتبط بگردد تمرکزش از روی کار اصلی برداشته میشود و اینکار زمان بر خواهد بود.',
        },
        {
            title: 'رونکوس نولام علیکم نام پروین',
            description:
                'طراحان سایت هنگام طراحی قالب سایت معمولا با این موضوع رو برو هستند که محتوای اصلی صفحات آماده نیست. در نتیجه طرح کلی دید درستی به کار فرما نمیدهد. اگر طراح بخواهد دنبال متن های مرتبط بگردد تمرکزش از روی کار اصلی برداشته میشود و اینکار زمان بر خواهد بود.',
        },
        {
            title: 'دویس انیم بیبندم دوی اوت فرینگیلا سسپندیس ول سید اولترکیئس',
            description:
                'طراحان سایت هنگام طراحی قالب سایت معمولا با این موضوع رو برو هستند که محتوای اصلی صفحات آماده نیست. در نتیجه طرح کلی دید درستی به کار فرما نمیدهد. اگر طراح بخواهد دنبال متن های مرتبط بگردد تمرکزش از روی کار اصلی برداشته میشود و اینکار زمان بر خواهد بود.',
        },
        {
            title: 'لکتس فرینگیلا ولوٹپت ایگستاس نیسی، ویورا ماریس',
            description:
                'طراحان سایت هنگام طراحی قالب سایت معمولا با این موضوع رو برو هستند که محتوای اصلی صفحات آماده نیست. در نتیجه طرح کلی دید درستی به کار فرما نمیدهد. اگر طراح بخواهد دنبال متن های مرتبط بگردد تمرکزش از روی کار اصلی برداشته میشود و اینکار زمان بر خواهد بود.',
        },
        {
            title: 'ویتای سولیچیتودین ویتای لیبرو تینسیدونت',
            description:
                'طراحان سایت هنگام طراحی قالب سایت معمولا با این موضوع رو برو هستند که محتوای اصلی صفحات آماده نیست. در نتیجه طرح کلی دید درستی به کار فرما نمیدهد. اگر طراح بخواهد دنبال متن های مرتبط بگردد تمرکزش از روی کار اصلی برداشته میشود و اینکار زمان بر خواهد بود.',
        },
        {
            title: 'تلوس ولیت ویتای ارکو لاسینیا فارترا، اوت لکتس پولوینار فسیلیسیس',
            description:
                'طراحان سایت هنگام طراحی قالب سایت معمولا با این موضوع رو برو هستند که محتوای اصلی صفحات آماده نیست. در نتیجه طرح کلی دید درستی به کار فرما نمیدهد. اگر طراح بخواهد دنبال متن های مرتبط بگردد تمرکزش از روی کار اصلی برداشته میشود و اینکار زمان بر خواهد بود.',
        },
    ],
}

const ps = {
    title: 'پرله‌پسې پوښتنې',
    description:
        'د خپل فرمایش پورې اړوند ستونزې مهرباني وکړئ د اړیکې فورم له لارې راپور کړئ. د فرمایش ستونزو ته په لاندې فورم کې رسیدګي نه کیږي.',
    answerQuestion: 'آیا خپله پوښتنه یا ځواب مو ونه موند؟',
    call: 'تماس ونیسئ',
    sendMessage: 'پیغام واستوئ',
    contactUsForm: 'د اړیکې فورم',
    faq: [
        {
            title: 'پر ځای تادیه کول',
            description:
                'تیمپردیت ګراویدا سکلیرسکو اوډیو ننک. اګیت فیلس، اوډیو بیبندم قیص اګیت سیت لورم دونک دیام. ولوټپت سید اورچی ټرپیس سیت دولور است پریتیم اګیت. ویتای ټرپیس اورچی ویل تلوس کورسوس لورم وستیبولوم قیص ایو. اوت کوممودو، اګیت لورم وینیناتیس اورنا.',
        },
        {
            title: 'رونکوس نولام علیکم نام پروین',
            description:
                'تیمپردیت ګراویدا سکلیرسکو اوډیو ننک. اګیت فیلس، اوډیو بیبندم قیص اګیت سیت لورم دونک دیام. ولوټپت سید اورچی ټرپیس سیت دولور است پریتیم اګیت. ویتای ټرپیس اورچی ویل تلوس کورسوس لورم وستیبولوم قیص ایو. اوت کوممودو، اګیت لورم وینیناتیس اورنا.',
        },
        {
            title: 'دویس انیم بیبندم دوی اوت فرینگیلا سسپندیس ول سید اولترکیئس',
            description:
                'تیمپردیت ګراویدا سکلیرسکو اوډیو ننک. اګیت فیلس، اوډیو بیبندم قیص اګیت سیت لورم دونک دیام. ولوټپت سید اورچی ټرپیس سیت دولور است پریتیم اګیت. ویتای ټرپیس اورچی ویل تلوس کورسوس لورم وستیبولوم قیص ایو. اوت کوممودو، اګیت لورم وینیناتیس اورنا.',
        },
        {
            title: 'لکتس فرینگیلا ولوټپت ایګستاس نیسی، ویورا ماریس',
            description:
                'تیمپردیت ګراویدا سکلیرسکو اوډیو ننک. اګیت فیلس، اوډیو بیبندم قیص اګیت سیت لورم دونک دیام. ولوټپت سید اورچی ټرپیس سیت دولور است پریتیم اګیت. ویتای ټرپیس اورچی ویل تلوس کورسوس لورم وستیبولوم قیص ایو. اوت کوممودو، اګیت لورم وینیناتیس اورنا.',
        },
        {
            title: 'ویتای سولیچیتودین ویتای لیبرو تینسیدونت',
            description:
                'تیمپردیت ګراویدا سکلیرسکو اوډیو ننک. اګیت فیلس، اوډیو بیبندم قیص اګیت سیت لورم دونک دیام. ولوټپت سید اورچی ټرپیس سیت دولور است پریتیم اګیت. ویتای ټرپیس اورچی ویل تلوس کورسوس لورم وستیبولوم قیص ایو. اوت کوممودو، اګیت لورم وینیناتیس اورنا.',
        },
        {
            title: 'تلوس ولیت ویتای ارکو لاسینیا فارترا، اوت لکتس پولیونار فسیلیسیس',
            description:
                'تیمپردیت ګراویدا سکلیرسکو اوډیو ننک. اګیت فیلس، اوډیو بیبندم قیص اګیت سیت لورم دونک دیام. ولوټپت سید اورچی ټرپیس سیت دولور است پریتیم اګیت. ویتای ټرپیس اورچی ویل تلوس کورسوس لورم وستیبولوم قیص ایو. اوت کوممودو، اګیت لورم وینیناتیس اورنا.',
        },
    ],
}

const en = {
    title: 'Frequently Questions',
    description:
        'Please report problems related to your order through the contact form. Order problems will not be handled in the form below.',
    answerQuestion: 'Did not find your answer or question?',
    call: 'Call',
    sendMessage: 'Send Message',
    contactUsForm: 'Contact us form',
    faq: [
        {
            title: 'Payment on the spot',
            description:
                'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
        },
        {
            title: 'Rhoncus nullam aliquam nam proin',
            description:
                'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
        },
        {
            title: 'Duis enim bibendum dui ut fringilla suspendisse vel sed ultricies',
            description:
                'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
        },
        {
            title: 'Lectus fringilla volutpat egestas nisi, viverra mauris',
            description:
                'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
        },
        {
            title: 'Vitae sollicitudin vitae libero tincidunt',
            description:
                'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
        },
        {
            title: 'Tellus velit vitae arcu lacinia pharetra, ut lectus pulvinar facilisis',
            description:
                'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
        },
    ],
}

export default function useFAQ() {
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

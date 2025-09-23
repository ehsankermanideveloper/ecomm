import { Locale } from '@/i18n/routing'
import Divider from './Divider'

const t: Record<Locale, any> = {
    en: {
        title: 'View Your Profile',
        intro: 'Your Profile in 4Sough gives you a snapshot of your account information, security settings, and preferences. “View Profile” shows your details in a read-only format. To make changes, tap Edit Profile.',
        accessTitle: 'How to Access Profile View',
        access: [
            'Open the 4Sough app.',
            'Go to Settings → Profile Management.',
            'By default, information appears in view mode.',
            'To edit, tap Edit Profile.',
        ],
        infoTitle: 'Information Displayed in Profile View',
        sections: [
            {
                h: '1. Personal Information',
                items: [
                    'Name — Your registered first and last name.',
                    'Email — Your verified email address (a ✅ appears once confirmed).',
                    'Phone Number — Verified number used for OTP login and order updates.',
                    'Birth Date — If provided.',
                    'Profile Picture — The photo you uploaded.',
                ],
                note: '👉All fields are read-only until you tap Edit Profile.',
            },
            {
                h: '2. Security Overview',
                items: [
                    'Password — Shows whether a password is set and the last updated date.',
                    'Sign-in Preferences — Current login method (e.g., “Sign in with OTP only”).',
                    'Two-Factor Authentication (2FA) — Indicates if 2FA is enabled.',
                ],
            },
            {
                h: '3. Preferences',
                items: [
                    'Default Language — Your selected app language (e.g., English).',
                    'Default Display Theme — Current theme (System, Dark, or Light).',
                ],
            },
            {
                h: '4. Account Details',
                items: [
                    'Account Status — The date and time your account was created.',
                    'Close My Account — A button to request closing your 4Sough account.',
                ],
            },
            {
                h: '5. Terms & Conditions',
                items: ['Privacy Policy', 'Terms of Use'],
                footer: 'These open in your browser for easy reference.',
            },
        ],
    },

    'fa-AF': {
        title: 'مشاهده پروفایل',
        intro: 'در 4Sough بخش «نمایش پروفایل» خلاصه‌ای از اطلاعات حساب، تنظیمات امنیتی و ترجیحات شما را به‌صورت فقط‌خواندنی نشان می‌دهد. برای اعمال تغییرات روی «ویرایش پروفایل» بزنید.',
        accessTitle: 'دسترسی به صفحه نمایش پروفایل',
        access: [
            'اپلیکیشن 4Sough را باز کنید.',
            'به تنظیمات → مدیریت پروفایل بروید.',
            'به‌صورت پیش‌فرض اطلاعات در حالت نمایش است.',
            'برای ویرایش، «ویرایش پروفایل» را انتخاب کنید.',
        ],
        infoTitle: 'اطلاعاتی که در این صفحه نمایش داده می‌شود',
        sections: [
            {
                h: '۱. اطلاعات شخصی',
                items: [
                    'نام — نام و نام خانوادگی ثبت‌شده شما',
                    'ایمیل — ایمیل تأییدشده (پس از تأیید، علامت ✅ نمایش داده می‌شود)',
                    'شماره موبایل — شماره تأییدشده برای ورود OTP و اطلاع‌رسانی سفارش‌ها',
                    'تاریخ تولد — در صورت ثبت',
                    'عکس پروفایل — تصویری که بارگذاری کرده‌اید',
                ],
                note: '👈تا هنگام زدن «ویرایش پروفایل»، همه‌ی فیلدها فقط‌خواندنی هستند.',
            },
            {
                h: '۲. نمای کلی امنیت',
                items: [
                    'رمز عبور — وضعیت داشتن رمز و تاریخ آخرین به‌روزرسانی',
                    'ترجیحات ورود — روش فعلی ورود (مثلاً «ورود فقط با OTP»)',
                    'احراز هویت دومرحله‌ای (2FA) — فعال بودن یا نبودن 2FA',
                ],
            },
            {
                h: '۳. ترجیحات',
                items: [
                    'زبان پیش‌فرض — زبان انتخابی اپلیکیشن (مثلاً فارسی)',
                    'تم نمایش پیش‌فرض — تم فعلی برنامه (سیستمی، تیره یا روشن)',
                ],
            },
            {
                h: '۴. جزئیات حساب',
                items: [
                    'وضعیت حساب — تاریخ و ساعت ایجاد حساب کاربری',
                    'بستن حساب — دکمه‌ی درخواست بستن حساب شما در 4Sough',
                ],
            },
            {
                h: '۵. شرایط و مقررات',
                items: ['حریم خصوصی', 'شرایط استفاده'],
                footer: 'این آیتم‌ها در مرورگر شما باز می‌شوند.',
            },
        ],
    },

    ps: {
        title: 'خپل پروفایل وګورئ',
        intro: 'په 4Sough کې د View Profile برخه ستاسو معلومات، امنیتي امستنې او خوښې یوازې د لوستلو په بڼه ښيي. که بدلون غواړئ، په Edit Profile ټپ وکړئ.',
        accessTitle: 'څنګه دې پاڼې ته ولاړ شو',
        access: [
            'د 4Sough اپ خلاص کړئ.',
            'Settings → Profile Management ته لاړ شئ.',
            'په تلواله توګه معلومات د کتنې په حالت کې وي.',
            'د سمون لپاره Edit Profile وټاکئ.',
        ],
        infoTitle: 'کوم معلومات ښودل کېږي',
        sections: [
            {
                h: '۱. شخصي معلومات',
                items: [
                    'نوم — ستاسې ثبت شوی نوم او تخلص',
                    'ایمیل — تایید شوی ایمیل (د تایید وروسته ✅ ښکاري)',
                    'د تلیفون شمېره — د OTP ننوت او خبرتیاوو لپاره تایید شوې شمېره',
                    'د زېږېدنې نېټه — که ثبت شوې وي',
                    'د پروفایل انځور — اپلوډ شوی عکس',
                ],
                note: '👈تر هغو ټول فیلډونه یوازې د لوستلو دي څو Edit Profile وهڅوئ.',
            },
            {
                h: '۲. امنیت لنډیز',
                items: [
                    'پاسورډ — ایا پاسورډ تنظیم شوی او د وروستي بدلون نېټه',
                    'د ننوتلو خوښې — اوسنی طریقه (لکه «فقط د OTP له لارې»)',
                    'دوو پړاوونو تایید (2FA) — فعال دی که نه',
                ],
            },
            {
                h: '۳. خوښې',
                items: [
                    'اصلي ژبه — د اپ ژبه (لکه پښتو)',
                    'اصلي بڼه/تم — فعلي تم (System، تور یا سپین)',
                ],
            },
            {
                h: '۴. د حساب جزیات',
                items: [
                    'وضعیت حساب — د حساب د جوړېدو نېټه او وخت',
                    'زما حساب وتړئ — د تړلو لپاره تڼۍ',
                ],
            },
            {
                h: '۵. شرطونه او مقررات',
                items: ['د محرمیت تګلاره', 'د کارولو شرطونه'],
                footer: 'دغه لینکونه ستاسو په براوزر کې خلاصیږي.',
            },
        ],
    },
}

export default function ProfileView({
    locale,
    id,
}: {
    locale: Locale
    id: string
}) {
    const tr = t[locale]
    const isRTL = locale === 'fa-AF' || locale === 'ps'

    return (
        <article
            id={id}
            className={`space-y-2 text-sm text-grayscale-700 lg:text-base ${isRTL ? 'text-right' : 'text-left'}`}
        >
            <header className="space-y-0">
                <h2 className="text-lg font-bold text-grayscale-950 lg:text-2xl">
                    {tr.title}
                </h2>
                <p className="">{tr.intro}</p>
            </header>

            <section className="p-5">
                <h3 className="mb-3 text-base font-semibold text-grayscale-950 lg:text-lg">
                    {tr.accessTitle}
                </h3>
                <ol className="ms-5 list-decimal gap-0">
                    {tr.access.map((li: string, i: number) => (
                        <li key={i} className="leading-relaxed">
                            {li}
                        </li>
                    ))}
                </ol>
            </section>
            <Divider />
            <section className="space-y-4">
                <h3 className="text-base font-semibold text-grayscale-950 lg:text-lg">
                    {tr.infoTitle}
                </h3>

                {tr.sections.map((sec: any, idx: number) => (
                    <div key={idx} className="">
                        <h4 className="font-medium">{sec.h}</h4>
                        <ul
                            className={`ms-5 ${isRTL ? 'list-disc rtl:ms-5' : 'list-disc'}`}
                        >
                            {sec.items.map((item: string, i: number) => (
                                <li key={i} className="">
                                    {item}
                                </li>
                            ))}
                        </ul>
                        {sec.note && (
                            <p className="mt-3 px-3 py-2">{sec.note}</p>
                        )}
                        {sec.footer && <p className="mt-3">{sec.footer}</p>}
                    </div>
                ))}
            </section>
        </article>
    )
}

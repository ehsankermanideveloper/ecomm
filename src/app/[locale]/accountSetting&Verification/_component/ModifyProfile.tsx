import { Locale } from '@/i18n/routing'
import Divider from './Divider'

const t: Record<Locale, any> = {
    en: {
        title: 'Modify / Update Your Profile',
        intro: 'Managing your profile is simple and secure. At 4Sough, your privacy and trust mean everything to us. You should always have complete control over your personal data and account details—so Profile Management is clear, flexible, and user-friendly.',
        accessTitle: 'How to Access Profile Editing?',
        accessSub: "You'll now be able to edit your details.",
        access: [
            'Open the 4Sough app.',
            'Go to Settings → Profile Management.',
            'Tap Edit Profile in the Personal Information section.',
        ],
        fieldsTitle: 'Fields You Can Modify?',
        fields: [
            {
                h: '1. First Name & Last Name',
                items: [
                    'Update your name as you want it to appear in your account and on communications.',
                    'Example: Use your full legal name for billing and invoices.',
                ],
            },
            {
                h: '2. Email Address',
                items: [
                    "Change your registered email if you've switched accounts.",
                    'A verification code (OTP) will be sent to your new email for confirmation.',
                    'Once verified, this email becomes your official login and communication channel.',
                ],
            },
            {
                h: '3. Phone Number',
                items: [
                    'Update your mobile number to continue receiving OTP codes and delivery updates.',
                    'A verification code will be sent to the new number before it replaces the old one.',
                ],
            },
            {
                h: '4. Date of Birth',
                items: [
                    'Update if needed. This is optional but helps personalize your experience.',
                ],
            },
            {
                h: '5. Profile Picture',
                items: [
                    'Tap the image to upload or replace your profile photo.',
                    'Supported formats: JPG, PNG.',
                    'Recommended size: clear headshot for recognition.',
                ],
            },
        ],
        savingTitle: 'Saving Your Updates',
        saving: [
            'After making your changes, tap Save Changes.',
            "If any field requires verification (email or phone), you'll be prompted to enter the OTP sent to your new contact details.",
            'Once confirmed, the updated information will appear instantly in your profile.',
        ],
        tipsTitle: 'Things to Keep in Mind',
        tips: [
            {
                k: 'Accuracy:',
                v: 'Always ensure your phone number and email are current; they’re required for login, order notifications, and account recovery.',
            },
            {
                k: 'Security:',
                v: 'Updates to sensitive fields (email, phone, password) are protected by OTP to prevent unauthorized changes.',
            },
            {
                k: 'Consistency:',
                v: 'Your updated details will automatically apply across your 4Sough account, including orders, delivery addresses, and communications.',
            },
        ],
    },

    'fa-AF': {
        title: 'ویرایش / به‌روزرسانی پروفایل',
        intro: 'مدیریت پروفایل در 4Sough ساده و امن است. شما همیشه باید کنترل کامل بر داده‌های شخصی و جزئیات حساب خود داشته باشید؛ به همین خاطر «مدیریت پروفایل» شفاف، منعطف و کاربرپسند طراحی شده است.',
        accessTitle: 'چگونه به ویرایش پروفایل دسترسی پیدا کنم؟',
        accessSub: 'اکنون می‌توانید جزئیات خود را ویرایش کنید.',
        access: [
            'اپلیکیشن 4Sough را باز کنید.',
            'به تنظیمات → مدیریت پروفایل بروید.',
            'در بخش اطلاعات شخصی، روی «ویرایش پروفایل» بزنید.',
        ],
        fieldsTitle: 'کدام فیلدها قابل ویرایش‌اند؟',
        fields: [
            {
                h: '۱. نام و نام خانوادگی',
                items: [
                    'نام خود را به شکلی که می‌خواهید در حساب و مکاتبات نمایش یابد، به‌روز کنید.',
                    'مثال: برای صورتحساب و فاکتورها از نام قانونی کامل استفاده کنید.',
                ],
            },
            {
                h: '۲. آدرس ایمیل',
                items: [
                    'اگر ایمیل‌تان را تغییر داده‌اید، ایمیل ثبت‌شده را عوض کنید.',
                    'برای تأیید، یک کد احراز (OTP) به ایمیل جدید ارسال می‌شود.',
                    'پس از تأیید، این ایمیل کانال رسمی ورود و ارتباطات شما خواهد بود.',
                ],
            },
            {
                h: '۳. شماره موبایل',
                items: [
                    'برای دریافت کدهای OTP و به‌روزرسانی‌های ارسال، شماره موبایل خود را به‌روز نگه دارید.',
                    'پیش از جایگزینی شماره قبلی، یک کد تأیید به شماره جدید ارسال می‌شود.',
                ],
            },
            {
                h: '۴. تاریخ تولد',
                items: [
                    'در صورت نیاز به‌روزرسانی کنید؛ اختیاری است اما تجربه شما را شخصی‌سازی می‌کند.',
                ],
            },
            {
                h: '۵. عکس پروفایل',
                items: [
                    'برای بارگذاری یا جایگزینی عکس پروفایل، روی تصویر بزنید.',
                    'فرمت‌های قابل قبول: JPG، PNG',
                    'پیشنهادی: تصویر پرتره واضح برای شناسایی بهتر.',
                ],
            },
        ],
        savingTitle: 'ذخیره‌سازی تغییرات',
        saving: [
            'پس از اعمال تغییرات، روی «ذخیره تغییرات» بزنید.',
            'اگر بخشی نیازمند تأیید باشد (ایمیل یا تلفن)، از شما خواسته می‌شود کد OTP ارسال‌شده به اطلاعات جدید را وارد کنید.',
            'پس از تأیید، اطلاعات جدید بلافاصله در پروفایل نمایش داده می‌شود.',
        ],
        tipsTitle: 'نکاتی که بهتر است بدانید',
        tips: [
            {
                k: 'دقت:',
                v: 'همیشه مطمئن شوید شماره موبایل و ایمیل شما به‌روز است؛ برای ورود، اعلان سفارش‌ها و بازیابی حساب ضروری‌اند.',
            },
            {
                k: 'امنیت:',
                v: 'به‌روزرسانی فیلدهای حساس (ایمیل، تلفن، رمز عبور) با OTP محافظت می‌شود تا از تغییرات غیرمجاز جلوگیری گردد.',
            },
            {
                k: 'یکپارچگی:',
                v: 'جزئیات به‌روزشده به‌صورت خودکار در سراسر حساب شما (سفارش‌ها، آدرس‌های تحویل و ارتباطات) اعمال می‌شود.',
            },
        ],
    },

    ps: {
        title: 'خپل پروفایل سمون / نو کول',
        intro: 'په 4Sough کې د پروفایل سمون اسانه او خوندي دی. تاسې باید تل د خپلو شخصي معلوماتو او حساب پر جزیاتو بشپړ واک ولرئ؛ له همدې امله د پروفایل مدیریت روښانه، انعطاف منونکی او کارن-دوست دی.',
        accessTitle: 'څنګه د پروفایل سمونې ته ولاړ شم؟',
        accessSub: 'اوس کولای شئ خپل معلومات وسموئ.',
        access: [
            'د 4Sough اپ خلاص کړئ.',
            'Settings → Profile Management ته لاړ شئ.',
            'د Personal Information په برخه کې Edit Profile وټپئ.',
        ],
        fieldsTitle: 'کومې برخې سمولای شم؟',
        fields: [
            {
                h: '۱. نوم او تخلص',
                items: [
                    'نوم داسې نوي کړئ چې په حساب او اړیکو کې څرګندېږي.',
                    'بیلګه: د بیلونو لپاره خپل قانوني بشپړ نوم وکاروئ.',
                ],
            },
            {
                h: '۲. ایمیل پته',
                items: [
                    'که ایمیل مو بدل شوی وي، ثبت شوی ایمیل نوي کړئ.',
                    'د تایید لپاره OTP کوډ نوې ایمیل ته استول کېږي.',
                    'له تایید وروسته، همدا ایمیل د ننوتلو او اړیکو رسمي چینل ګرځي.',
                ],
            },
            {
                h: '۳. د تلیفون شمېره',
                items: [
                    'شمېره نوې کړئ څو د OTP کوډونه او د سپارښتو خبرتیاوې مو جاري پاتې شي.',
                    'له زړې شمېره دمخه، نوې شمېره د OTP له لارې تاییدیږي.',
                ],
            },
            {
                h: '۴. د زېږېدنې نېټه',
                items: ['که اړتیا وي نوي کړئ؛ اختیاري ده خو تجربه شخصي کوي.'],
            },
            {
                h: '۵. د پروفایل انځور',
                items: [
                    'پر انځور ټپ کړئ څو پورته یا بدل یې کړئ.',
                    'منل شوي بڼې: JPG، PNG',
                    'سپارښتنه: روښانه مخ انځور د پېژندنې لپاره.',
                ],
            },
        ],
        savingTitle: 'ستاسو بدلونونه خوندي کول',
        saving: [
            'له بدلونونو وروسته په Save Changes کلیک/ټپ وکړئ.',
            'که کومه برخه تایید ته اړتیا ولري (ایمیل یا تلیفون)، د OTP داخلولو غوښتنه به درنه وشي.',
            'له تایید وروسته، معلومات سمدستي په پروفایل کې ښکاري.',
        ],
        tipsTitle: 'مهمې یادونې',
        tips: [
            {
                k: 'دقت:',
                v: 'خپل ایمیل او تلیفون تازه وساتئ؛ د ننوت، خبرتیاوو او حساب د بیا ترلاسه کولو لپاره اړین دي.',
            },
            {
                k: 'امنیت:',
                v: 'حساس بدلونونه (ایمیل، تلیفون، پاسورډ) د OTP له لارې خوندي کېږي.',
            },
            {
                k: 'یو شان والي:',
                v: 'نوي معلومات په اتومات ډول په ټوله 4Sough کې پلي کېږي (سپارښتې، د لېږد پتې او اړیکې).',
            },
        ],
    },
}

export default function ModifyProfile({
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
            className={`space-y-8 text-grayscale-700 text-sm lg:text-base ${isRTL ? 'text-right' : 'text-left'}`}
        >
            <header className="space-y-2">
                <h2 className="text-lg lg:text-2xl font-bold text-grayscale-950">
                    {tr.title}
                </h2>
                <p className="leading-relaxed">{tr.intro}</p>
            </header>

            {/* Access */}
            <section className="rounded-xl p-5">
                <h3 className="mb-3 text-base lg:text-lg font-semibold text-grayscale-950">
                    {tr.accessTitle}
                </h3>
                <ol className="ms-5 list-decimal space-y-1">
                    {tr.access.map((li: string, i: number) => (
                        <li key={i} className="leading-relaxed">
                            {li}
                        </li>
                    ))}
                </ol>
                <p className="mt-3 text-sm">{tr.accessSub}</p>
            </section>
 <Divider />
            {/* Fields */}
            <section className="space-y-5">
                <h3 className="text-base lg:text-lg font-semibold text-grayscale-700">
                    {tr.fieldsTitle}
                </h3>
                {tr.fields.map((sec: any, idx: number) => (
                    <div key={idx} className="rounded-xl">
                        <h4 className="mb-2 font-medium">{sec.h}</h4>
                        <ul
                            className={`ms-5 ${isRTL ? 'list-disc rtl:ms-5' : 'list-disc'}`}
                        >
                            {sec.items.map((item: string, i: number) => (
                                <li key={i} className="leading-relaxed">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </section>

             <Divider />
            {/* Saving */}
                        <section className="rounded-xl">
                <h3 className="mb-3 text-base lg:text-lg font-semibold text-grayscale-950">
                    {tr.savingTitle}
                </h3>
                <ul className="ms-5 list-disc">
                    {tr.saving.map((li: string, i: number) => (
                        <li key={i} className="leading-relaxed">
                            {li}
                        </li>
                    ))}
                </ul>
            </section>
 <Divider />
            {/* Tips */}
            <section className="rounded-xl">
                <h3 className="mb-3 text-base lg:text-lg font-semibold text-grayscale-950">
                    {tr.tipsTitle}
                </h3>
                <ul className="">
                    {tr.tips.map((x: any, i: number) => (
                        <li key={i} className="leading-relaxed">
                            <span className="font-medium">{x.k} </span>
                            <span className="">{x.v}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </article>
    )
}

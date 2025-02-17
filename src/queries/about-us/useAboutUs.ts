import { useEffect } from 'react'

import useLocale from '@/hooks/useLocale'
import { useState } from 'react'

const fa = {
    title: `درباره ای‌کام!`,
    description:
        'ما همیشه در تلاشیم تا خود را بیان کنیم و رویاهای خود را به واقعیت تبدیل کنیم.',

    welcome: {
        title: 'خوش آمدید به ای‌کام!',
        description:
            'در ای‌کام، ما بر این باوریم که خرید باید تجربه‌ای لذت‌بخش باشد که شما را به محصولات منحصر به فرد و فروشندگان پرشور از سراسر جهان متصل کند. ای‌کام در [سال] تأسیس شد و هدف ما ایجاد بازاری آنلاین پر رونق است که نه تنها انتخاب گسترده‌ای از محصولات را ارائه دهد، بلکه پلتفرمی برای رشد هنرمندان، خالقان و کسب‌وکارهای کوچک فراهم کند.',
    },
    ourVision: {
        title: 'دیدگاه ما',
        description:
            'ما دنیایی را تصور می‌کنیم که در آن مصرف‌کنندگان به طیف گسترده‌ای از محصولات دسترسی داشته باشند که ارزش‌ها و سلیقه‌های آن‌ها را بازتاب می‌دهند. هدف ما این است که کشف و خرید کالاهای با کیفیت بالا را برای شما آسان کنیم و از فروشندگان مستقل و روش‌های پایدار حمایت کنیم.',
    },
    ourValues: {
        title: 'ارزش‌های ما',
        description:
            'ما همیشه در تلاشیم تا خود را بیان کنیم و رویاهای خود را به واقعیت تبدیل کنیم.',
        items: [
            {
                title: 'کاملاً یکپارچه',
                description:
                    'ما از دیگران انتقاد می‌کنیم، اعتماد به آن‌ها را از دست می‌دهیم و دوباره عقب می‌نشینیم.',
            },
            {
                title: 'عملکرد پرداخت',
                description:
                    'ما از دیگران انتقاد می‌کنیم، اعتماد به آن‌ها را از دست می‌دهیم و دوباره عقب می‌نشینیم.',
            },
            {
                title: 'کامپوننت‌های پیش‌ساخته',
                description:
                    'ما از دیگران انتقاد می‌کنیم، اعتماد به آن‌ها را از دست می‌دهیم و دوباره عقب می‌نشینیم.',
            },
            {
                title: 'پلتفرم بهبود یافته',
                description:
                    'ما از دیگران انتقاد می‌کنیم، اعتماد به آن‌ها را از دست می‌دهیم و دوباره عقب می‌نشینیم.',
            },
        ],
    },
    weOffer: {
        title: 'آنچه ما ارائه می‌دهیم',
        description:
            'ما همیشه در تلاشیم تا خود را بیان کنیم و رویاهای خود را به واقعیت تبدیل کنیم.',
        items: [
            {
                title: 'انتخاب متنوع',
                description:
                    'از محصولات دست‌ساز گرفته تا محصولات قدیمی و لوازم روزمره، بازار ما شامل محصولات مختلفی است که برای هر سلیقه‌ای چیزی دارد.',
            },
            {
                title: 'توانمندسازی فروشندگان',
                description:
                    'ما متعهد هستیم تا کسب‌وکارهای کوچک و هنرمندان را با ارائه ابزارهایی که برای رسیدن به مخاطبان گسترده‌تر نیاز دارند، توانمند سازیم.',
            },
            {
                title: 'تمرکز بر جامعه',
                description:
                    'ما بیش از یک بازار هستیم؛ ما یک جامعه‌ایم. ما به ایجاد ارتباط بین خریداران و فروشندگان، تشویق به گفتگو و ترویج همکاری اعتقاد داریم.',
            },
            {
                title: 'تمرکز بر کاربر',
                description:
                    'رضایت شما اولویت ماست. پلتفرم کاربرپسند ما، گزینه‌های پرداخت امن و خدمات مشتری پاسخگو برای ایجاد یک تجربه خرید بی‌نقص و لذت‌بخش طراحی شده‌اند.',
            },
        ],
    },
    joinUs: {
        title: 'با ما بپیوندید',
        description: `ما از شما دعوت میکنیم تا بازار ما را کشف کنید، مورد علاقه های جدید را کشف کنید، و از فروشندگان با استعداد پشت هر محصول حمایت کنید. چه شما به دنبال یک هدیه بی نظیر، دکور خانه، یا آخرین گرایش ها باشید، ما اینجا هستیم تا به شما کمک کنیم تا دقیقاً چیزی را که نیاز دارید پیدا کنید.`,
    },
    descriptionFooter: `تشکر از اینکه بخشی از خانواده [نام بازار شما] هستید. با هم، بیایید خلاقیت، صنعتگری و جامعه را تجلیل کنیم! برای هرگونه پرس و جو، با ما در [معلومات تماس] تماس بگیرید. ما را در [لینک های رسانه های اجتماعی] دنبال کنید تا از ورودی های جدید، تبلیغات و موارد دیگر به روز باشید. خرید مبارک!`,
}

const ps = {
    title: `د ای‌کام په اړه!`,
    description:
        'موږ تل هڅه کوو چې خپل ځان څرګند کړو او خپل خوبونه په حقیقت بدل کړو.',

    welcome: {
        title: 'ای‌کام ته ښه راغلاست!',
        description:
            'په ای‌کام کې، موږ باور لرو چې پلورل باید یوه خوښونکې تجربه وي چې تاسو له ځانګړو محصولاتو او د نړۍ له ګوټ ګوټ څخه له جذاب پلورونکو سره ونښلوي. ای‌کام په [کال] کې جوړ شو او زموږ هدف دا دی چې یو داسې ژوندی آنلاین بازار جوړ کړو چې نه یوازې د محصولاتو پراخه انتخاب وړاندې کړي، بلکې یو پلیټ فارم د هنرمندانو، خالقانو او کوچنیو سوداګریو د پرمختګ لپاره برابر کړي.',
    },
    ourVision: {
        title: 'زموږ لید',
        description:
            'موږ یو داسې نړۍ تصور کوو چیرې چې مصرف کوونکي د محصولاتو پراخې کچې ته لاسرسی ولري چې د دوی ارزښتونه او خوندونه منعکس کوي. زموږ هدف دا دی چې تاسو ته د لوړ کیفیت توکو موندل او پیرودل اسانه کړو او د خپلواکو پلورونکو او دوامداره عملونو ملاتړ وکړو.',
    },
    ourValues: {
        title: 'زموږ ارزښتونه',
        description:
            'موږ تل هڅه کوو چې خپل ځان څرګند کړو او خپل خوبونه په حقیقت بدل کړو.',
        items: [
            {
                title: 'بشپړ ادغام',
                description:
                    'موږ له نورو څخه انتقاد کوو، اعتماد یې له لاسه ورکوو او بیا شاته ځو.',
            },
            {
                title: 'د پیسو ورکولو فعالیت',
                description:
                    'موږ له نورو څخه انتقاد کوو، اعتماد یې له لاسه ورکوو او بیا شاته ځو.',
            },
            {
                title: 'مخکې جوړ شوي اجزا',
                description:
                    'موږ له نورو څخه انتقاد کوو، اعتماد یې له لاسه ورکوو او بیا شاته ځو.',
            },
            {
                title: 'وړاندیز شوې پلیټ فارم',
                description:
                    'موږ له نورو څخه انتقاد کوو، اعتماد یې له لاسه ورکوو او بیا شاته ځو.',
            },
        ],
    },
    weOffer: {
        title: 'څه چې موږ وړاندیز کوو',
        description:
            'موږ تل هڅه کوو چې خپل ځان څرګند کړو او خپل خوبونه په حقیقت بدل کړو.',
        items: [
            {
                title: 'ګډ انتخاب',
                description:
                    'له لاس جوړو شوو توکو څخه تر زاړه موندنو او ورځني اړینو پورې، زموږ بازار د مختلفو کټګوریو محصولات وړاندې کوي، چې د هر چا لپاره یو څه لري.',
            },
            {
                title: 'د پلورونکو پیاوړتیا',
                description:
                    'موږ ژمن یو چې کوچني سوداګرۍ او هنرمندان پیاوړي کړو، د هغوې ته هغه وسایل وړاندې کولو سره چې د پراخې لیدونکو ته د رسیدلو لپاره اړتیا لري.',
            },
            {
                title: 'په ټولنه تمرکز',
                description:
                    'موږ یوازې یو بازار نه یو؛ موږ یوه ټولنه یو. موږ په پیرودونکو او پلورونکو ترمنځ اړیکې رامینځته کولو، خبرې اترې هڅولو، او همکارۍ ته وده ورکولو باور لرو.',
            },
            {
                title: 'کاروونکي باندې تمرکز',
                description:
                    'ستاسو رضایت زموږ لومړیتوب دی. زموږ کاروونکي دوستانه پلیټ فارم، خوندي تادیاتو اختیارونه، او ځواب ویونکي د پیرودونکو خدمتونه ستاسو د پلور تجربه بې له ستونزو او خوندوره جوړولو لپاره ډیزاین شوي.',
            },
        ],
    },
    joinUs: {
        title: 'له موږ سره یوځای شئ',
        description: `ما از شما دعوت میکنیم تا بازار ما را کشف کنید، مورد علاقه های جدید را کشف کنید، و از فروشندگان با استعداد پشت هر محصول حمایت کنید. چه شما به دنبال یک هدیه بی نظیر، دکور خانه، یا آخرین گرایش ها باشید، ما اینجا هستیم تا به شما کمک کنیم تا دقیقاً چیزی را که نیاز دارید پیدا کنید.`,
    },
    descriptionFooter: `د [ستاسو د بازار ځای نوم] د کورنۍ د یوې برخې کیدو لپاره مننه. په ګډه، راځئ چې خلاقیت، هنري، او ټولنه ولمانځو! د هر ډول پوښتنو لپاره، وړیا احساس وکړئ موږ سره اړیکه ونیسئ [د اړیکو معلومات]. موږ په [ټولنیزو رسنیو لینکونو] کې تعقیب کړئ ترڅو د نوي رارسیدو ، ترویجونو او نورو په اړه تازه پاتې شئ. خوشحاله پیرود!`,
}

const en = {
    title: `About E-com!`,
    description:
        'We’re constantly trying to express ourselves and actualize our dreams.',

    welcome: {
        title: 'Welcome to E-Com!',
        description:
            'At Chaharsough, we believe that shopping should be a delightful experience, connecting you with unique products and passionate sellers from around the world. Founded in [Year], our mission is to create a vibrant online marketplace that offers not just a wide selection of items, but also a platform for artisans, creators, and small businesses to thrive.',
    },
    ourVision: {
        title: 'Our Vision',
        description:
            'We envision a world where consumers have access to a diverse range of products that reflect their values and tastes. Our goal is to make it easy for you to discover and purchase high-quality goods while supporting independent sellers and sustainable practices.',
    },
    ourValues: {
        title: 'Our Values',
        description:
            'We’re constantly trying to express ourselves and actualize our dreams.',
        items: [
            {
                title: 'Fully integrated',
                description:
                    'We get insulted by others, lose trust for those We get back freezes',
            },
            {
                title: 'Payments functionality',
                description:
                    'We get insulted by others, lose trust for those We get back freezes',
            },
            {
                title: 'Prebuilt components',
                description:
                    'We get insulted by others, lose trust for those We get back freezes',
            },
            {
                title: 'Improved platform',
                description:
                    'We get insulted by others, lose trust for those We get back freezes',
            },
        ],
    },
    weOffer: {
        title: 'What We Offer',
        description:
            'We’re constantly trying to express ourselves and actualize our dreams.',
        items: [
            {
                title: 'Diverse Selection',
                description:
                    'From handcrafted items to vintage finds and everyday essentials, our marketplace features products across various categories, ensuring there’s something for everyone.',
            },
            {
                title: 'Empowering Sellers',
                description:
                    'We are committed to empowering small businesses and artisans by providing them with the tools they need to reach a broader audience.',
            },
            {
                title: 'Community Focused',
                description:
                    'We are more than just a marketplace; we are a community. We believe in fostering connections between buyers and sellers, encouraging dialogue, and promoting collaboration.',
            },
            {
                title: 'User Focus',
                description:
                    'Your satisfaction is our priority. Our user-friendly platform, secure payment options, and responsive customer service are designed to make your shopping experience seamless and enjoyable.',
            },
        ],
    },
    joinUs: {
        title: 'Join Us',
        description: `We invite you to explore our marketplace, discover new favorites, and support the talented sellers behind each product. Whether you’re looking for a one-of-a-kind gift, home décor, or the latest trends, we are here to help you find exactly what you need.`,
    },
    descriptionFooter: `Thank you for being a part of the [Your Marketplace Name] family. Together, let’s celebrate creativity, craftsmanship, and community! For any inquiries, feel free to contact us at [contact information]. Follow us on [social media links] to stay updated on new arrivals, promotions, and more. Happy shopping!`,
}

export default function useAboutUs() {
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

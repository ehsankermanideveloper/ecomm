import { LocaleCode } from '@/hooks/useLocale'

export type FaqItem = {
    title:string
    key:string
    description:string
}

const fa = {
    title: 'سوالات متداول',
    description:
        'لطفاً مشکلات مربوط به سفارش خود را از طریق فرم تماس گزارش دهید. مشکلات سفارش در فرم زیر رسیدگی نخواهد شد.',
    answerQuestion: 'آیا پاسخ یا سوال خود را نیافتید؟',
    call: 'تماس بگیرید',
    sendMessage: 'پیام بفرستید',
    contactUsForm: 'فرم تماس با ما',

    faqs: [
        {
            title: 'ثبت‌نام و حساب کاربری',
            key: 'registration-and-account',
            faqs: [
                {
                    title: 'چگونه می‌توانم در وب‌سایت ثبت‌نام کنم؟',
                    key: 'how-can-i-register-on-the-website',
                    description:
                        "شما می‌توانید با کلیک روی گزینه 'ثبت‌نام' در بالای صفحه و وارد کردن جزئیات خود، یک حساب کاربری ایجاد کنید.",
                },
                {
                    title: 'آیا برای خرید نیاز به حساب کاربری دارم؟',
                    key: 'do-i-need-an-account-to-make-a-purchase',
                    description:
                        'بله، داشتن حساب کاربری باعث بهبود تجربه خرید و پیگیری سفارشات می‌شود.',
                },
                {
                    title: 'چگونه می‌توانم رمز عبور خود را بازنشانی کنم؟',
                    key: 'how-can-i-reset-my-password',
                    description:
                        "روی گزینه 'فراموشی رمز عبور' کلیک کنید، ایمیل خود را وارد کنید و مراحل راهنما را دنبال نمایید.",
                },
                {
                    title: 'چگونه می‌توانم اطلاعات شخصی خود را به‌روزرسانی کنم؟',
                    key: 'how-can-i-update-my-personal-information',
                    description:
                        "وارد حساب خود شوید، به بخش 'تنظیمات' بروید و اطلاعات خود را به‌روزرسانی کنید.",
                },
                {
                    title: 'آیا اطلاعات شخصی من در وب‌سایت محفوظ است؟',
                    key: 'is-my-personal-information-secure-on-the-website',
                    description:
                        'بله، تمامی اطلاعات شما رمزگذاری شده و با استفاده از فناوری‌های پیشرفته امنیتی محافظت می‌شود.',
                },
            ],
        },
        {
            title: 'سفارش و خرید',
            key: 'ordering-and-purchasing',
            faqs: [
                {
                    title: 'چگونه می‌توانم یک محصول را جستجو و پیدا کنم؟',
                    key: 'how-can-i-search-for-and-find-a-product',
                    description:
                        'از نوار جستجو در بالای صفحه برای یافتن محصول مورد نظر خود استفاده کنید.',
                },
                {
                    title: 'چگونه می‌توانم یک سفارش ثبت کنم؟',
                    key: 'how-can-i-place-an-order',
                    description:
                        'محصول را انتخاب کنید، آن را به سبد خرید خود اضافه کنید و مراحل پرداخت را تکمیل کنید.',
                },
                {
                    title: 'چگونه می‌توانم وضعیت سفارش خود را پیگیری کنم؟',
                    key: 'how-can-i-track-my-order-status',
                    description:
                        "وارد حساب خود شوید و بخش 'سفارشات من' را بررسی کنید.",
                },
                {
                    title: 'آیا پس از پرداخت، می‌توانم سفارش خود را تغییر داده یا لغو کنم؟',
                    key: 'can-i-modify-or-cancel-my-order-after-payment',
                    description:
                        'این موضوع بستگی به وضعیت سفارش دارد. لطفاً با پشتیبانی مشتریان تماس بگیرید.',
                },
            ],
        },
        {
            title: 'روش‌های پرداخت',
            key: 'payment-methods',
            faqs: [
                {
                    title: 'چه روش‌های پرداختی پشتیبانی می‌شوند؟',
                    key: 'what-payment-methods-are-supported',
                    description:
                        'ما از انتقال بانکی و پرداخت نقدی هنگام تحویل پشتیبانی می‌کنیم.',
                },
            ],
        },
        {
            title: 'ارسال و تحویل',
            key: 'shipping-and-delivery',
            faqs: [
                {
                    title: 'هزینه ارسال چقدر است؟',
                    key: 'how-much-is-the-shipping-cost',
                    description:
                        'هزینه ارسال بسته به آدرس تحویل و وزن محصول متفاوت است. مبلغ دقیق در هنگام پرداخت نمایش داده می‌شود.',
                },
                {
                    title: 'تحویل چقدر زمان می‌برد؟',
                    key: 'how-long-does-delivery-take',
                    description:
                        'بسته به موقعیت مکانی شما، تحویل بین ۱ تا ۳ روز کاری زمان می‌برد.',
                },
                {
                    title: 'چگونه می‌توانم ارسال سفارش خود را پیگیری کنم؟',
                    key: 'how-can-i-track-my-order-shipment',
                    description:
                        'پس از ارسال سفارش، یک کد رهگیری دریافت خواهید کرد که می‌توانید در وب‌سایت استفاده کنید.',
                },
            ],
        },
        {
            title: 'بازگشت و تعویض',
            key: 'returns-and-exchanges',
            faqs: [
                {
                    title: 'آیا می‌توانم یک محصول را بازگردانم؟',
                    key: 'can-i-return-a-product',
                    description:
                        'بله، در صورت وجود مشکل در محصول، می‌توانید آن را ظرف ۷ روز بازگردانید.',
                },
                {
                    title: 'چگونه می‌توانم درخواست بازگشت بدهم؟',
                    key: 'how-can-i-request-a-return',
                    description:
                        "وارد حساب خود شوید، به بخش 'سفارشات من' بروید و گزینه 'درخواست بازگشت' را انتخاب کنید.",
                },
            ],
        },
        {
            title: 'پشتیبانی مشتریان و تماس',
            key: 'customer-support-and-contact',
            faqs: [
                {
                    title: 'چگونه می‌توانم با پشتیبانی مشتریان تماس بگیرم؟',
                    key: 'how-can-i-contact-customer-support',
                    description:
                        'شما می‌توانید از طریق ایمیل یا شماره تلفن درج شده در وب‌سایت با ما تماس بگیرید.',
                },
                {
                    title: 'ساعت کاری پشتیبانی مشتریان چگونه است؟',
                    key: 'what-are-the-customer-support-working-hours',
                    description:
                        'پشتیبانی از شنبه تا پنجشنبه، از ساعت ۹ صبح تا ۶ عصر در دسترس است.',
                },
            ],
        },
        {
            title: 'امنیت و حریم خصوصی',
            key: 'security-and-privacy',
            faqs: [
                {
                    title: 'چگونه می‌توانم امنیت حساب خود را حفظ کنم؟',
                    key: 'how-can-i-ensure-my-account-security',
                    description:
                        'برای حفظ امنیت حساب خود از یک رمز عبور قوی استفاده کنید.',
                },
                {
                    title: 'آیا اطلاعات من با اشخاص ثالث به اشتراک گذاشته می‌شود؟',
                    key: 'is-my-information-shared-with-third-parties',
                    description:
                        'خیر، ما فقط از اطلاعات شخصی شما برای پردازش سفارش استفاده می‌کنیم و آن را با اشخاص ثالث به اشتراک نمی‌گذاریم.',
                },
            ],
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
    faqs: [
        {
            title: 'ثبت نام او حساب',
            key: 'registration-and-account',
            faqs: [
                {
                    title: 'زه څنګه کولای شم په ویب‌سایټ کې ثبت نام وکړم؟',
                    key: 'how-can-i-register-on-the-website',
                    description:
                        "تاسو کولای شئ د 'ثبت نام' پر تڼۍ کلیک وکړئ او خپل معلومات داخل کړئ.",
                },
                {
                    title: 'آیا د پیرودلو لپاره حساب ته اړتیا ده؟',
                    key: 'do-i-need-an-account-to-make-a-purchase',
                    description:
                        'هو، حساب درلودل د ښه پیرود تجربې او د امرونو تعقیب لپاره اړین دی.',
                },
                {
                    title: 'زه څنګه کولای شم خپل رمز بدل کړم؟',
                    key: 'how-can-i-reset-my-password',
                    description:
                        "د 'رمز هیر شوی' انتخاب باندې کلیک وکړئ، خپل ایمیل داخل کړئ او مراحل تعقیب کړئ.",
                },
                {
                    title: 'زه څنګه کولای شم خپل شخصي معلومات تازه کړم؟',
                    key: 'how-can-i-update-my-personal-information',
                    description:
                        "خپل حساب ته لاړ شئ، د 'تنظیمات' برخه خلاصه کړئ او خپل معلومات تازه کړئ.",
                },
                {
                    title: 'آیا زما شخصي معلومات په ویب‌سایټ کې خوندي دي؟',
                    key: 'is-my-personal-information-secure-on-the-website',
                    description:
                        'هو، ستاسو ټول معلومات د پرمختللو امنیتي تکنالوژیو په کارولو سره ساتل کېږي.',
                },
            ],
        },
        {
            title: 'سفارش او پیرود',
            key: 'ordering-and-purchasing',
            faqs: [
                {
                    title: 'زه څنګه کولای شم محصول ومومم؟',
                    key: 'how-can-i-search-for-and-find-a-product',
                    description:
                        'تاسو کولای شئ د ویب‌سایټ د لټون پټۍ څخه استفاده وکړئ.',
                },
                {
                    title: 'زه څنګه کولای شم یو امر ورکړم؟',
                    key: 'how-can-i-place-an-order',
                    description:
                        'محصول انتخاب کړئ، دا خپل کارت ته اضافه کړئ او د پیسو ورکولو پروسه بشپړه کړئ.',
                },
                {
                    title: 'زه څنګه کولای شم د خپل امر حالت وڅارم؟',
                    key: 'how-can-i-track-my-order-status',
                    description:
                        "خپل حساب ته لاړ شئ او د 'زما امرونه' برخه وګورئ.",
                },
                {
                    title: 'آیا زه کولای شم د پیسو ورکولو وروسته خپل امر تغییر یا لغوه کړم؟',
                    key: 'can-i-modify-or-cancel-my-order-after-payment',
                    description:
                        'دا د امر وضعیت پورې اړه لري. مهرباني وکړئ د مراجعینو ملاتړ سره اړیکه ونیسئ.',
                },
            ],
        },
        {
            title: 'د تادیې میتودونه',
            key: 'payment-methods',
            faqs: [
                {
                    title: 'کومې تادیې میتودونه ملاتړ کېږي؟',
                    key: 'what-payment-methods-are-supported',
                    description: 'موږ د بانکي انتقال او نقدي تادیې ملاتړ کوو.',
                },
            ],
        },
        {
            title: 'لېږد او تحویل',
            key: 'shipping-and-delivery',
            faqs: [
                {
                    title: 'د تحویلي لګښت څومره دی؟',
                    key: 'how-much-is-the-shipping-cost',
                    description:
                        'دا د تحویلي پته او د محصول وزن پورې اړه لري. اصلي بیه د تسویه حساب پر مهال ښودل کېږي.',
                },
                {
                    title: 'تحویلي څومره وخت نیسي؟',
                    key: 'how-long-does-delivery-take',
                    description:
                        'تحویلي له ۱ څخه تر ۳ کاري ورځو پورې وخت نیسي.',
                },
                {
                    title: 'زه څنګه کولای شم د خپل امر تحویل وڅارم؟',
                    key: 'how-can-i-track-my-order-shipment',
                    description:
                        'کله چې ستاسو امر واستول شي، تاسو ته به د تعقیب کود درکړل شي.',
                },
            ],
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
    faqs: [
        {
            title: 'Registration and Account',
            key: 'registration-and-account',
            faqs: [
                {
                    title: 'How can I register on the website?',
                    key: 'how-can-i-register-on-the-website',
                    description:
                        "You can create an account by clicking on the 'Sign Up' option at the top of the page and entering your details.",
                },
                {
                    title: 'Do I need an account to make a purchase?',
                    key: 'do-i-need-an-account-to-make-a-purchase',
                    description:
                        'Yes, having an account allows for a better shopping experience and order tracking.',
                },
                {
                    title: 'How can I reset my password?',
                    key: 'how-can-i-reset-my-password',
                    description:
                        "Click on the 'Forgot Password' option, enter your email, and follow the instructions to reset your password.",
                },
                {
                    title: 'How can I update my personal information?',
                    key: 'how-can-i-update-my-personal-information',
                    description:
                        "Log into your account, go to the 'Settings' section, and update your details.",
                },
                {
                    title: 'Is my personal information secure on the website?',
                    key: 'is-my-personal-information-secure-on-the-website',
                    description:
                        'Yes, all your information is encrypted and protected using advanced security technologies.',
                },
            ],
        },
        {
            title: 'Ordering and Purchasing',
            key: 'ordering-and-purchasing',
            faqs: [
                {
                    title: 'How can I search for and find a product?',
                    key: 'how-can-i-search-for-and-find-a-product',
                    description:
                        'Use the search bar at the top of the page to find your desired product.',
                },
                {
                    title: 'How can I place an order?',
                    key: 'how-can-i-place-an-order',
                    description:
                        'Select the product, add it to your cart, and proceed with the checkout process.',
                },
                {
                    title: 'How can I track my order status?',
                    key: 'how-can-i-track-my-order-status',
                    description:
                        "Log into your account and visit the 'My Orders' section to check your order status.",
                },
                {
                    title: 'Can I modify or cancel my order after payment?',
                    key: 'can-i-modify-or-cancel-my-order-after-payment',
                    description:
                        'This depends on the order status. Please contact customer support for assistance.',
                },
            ],
        },
        {
            title: 'Payment Methods',
            key: 'payment-methods',
            faqs: [
                {
                    title: 'What payment methods are supported?',
                    key: 'what-payment-methods-are-supported',
                    description:
                        'We support bank transfers and cash on delivery.',
                },
            ],
        },
        {
            title: 'Shipping and Delivery',
            key: 'shipping-and-delivery',
            faqs: [
                {
                    title: 'How much is the shipping cost?',
                    key: 'how-much-is-the-shipping-cost',
                    description:
                        'Shipping costs vary based on the delivery address and product weight. The exact fee is displayed at checkout.',
                },
                {
                    title: 'How long does delivery take?',
                    key: 'how-long-does-delivery-take',
                    description:
                        'Delivery takes between 1 to 3 business days, depending on your location.',
                },
                {
                    title: 'How can I track my order shipment?',
                    key: 'how-can-i-track-my-order-shipment',
                    description:
                        'Once your order is shipped, you will receive a tracking code that you can use on the website.',
                },
            ],
        },
        {
            title: 'Returns and Exchanges',
            key: 'returns-and-exchanges',
            faqs: [
                {
                    title: 'Can I return a product?',
                    key: 'can-i-return-a-product',
                    description:
                        'Yes, if there is an issue with the product, you can return it within 7 days.',
                },
                {
                    title: 'How can I request a return?',
                    key: 'how-can-i-request-a-return',
                    description:
                        "Log into your account, go to 'My Orders,' and select the 'Request Return' option.",
                },
            ],
        },
        {
            title: 'Customer Support and Contact',
            key: 'customer-support-and-contact',
            faqs: [
                {
                    title: 'How can I contact customer support?',
                    key: 'how-can-i-contact-customer-support',
                    description:
                        'You can reach us via email or the phone number listed on our website.',
                },
                {
                    title: 'What are the customer support working hours?',
                    key: 'what-are-the-customer-support-working-hours',
                    description:
                        'Support is available from Saturday to Thursday, from 9 AM to 6 PM.',
                },
            ],
        },
        {
            title: 'Security and Privacy',
            key: 'security-and-privacy',
            faqs: [
                {
                    title: 'How can I ensure my account security?',
                    key: 'how-can-i-ensure-my-account-security',
                    description:
                        'Use a strong password to keep your account secure.',
                },
                {
                    title: 'Is my information shared with third parties?',
                    key: 'is-my-information-shared-with-third-parties',
                    description:
                        'No, we only use your personal information for order processing and do not share it with third parties.',
                },
            ],
        },
    ],
}

export default function getFAQdata(locale: LocaleCode) {
    switch (locale) {
        case 'fa-AF':
            return fa
        case 'ps':
            return ps
        case 'en':
            return en
    }
}

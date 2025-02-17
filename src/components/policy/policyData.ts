export type PolicyDataType = {
    [key: string]: {
        title?: string
        items?: string[]
        footer?: string
        description?: string
        back?: string
        tableOfContent?: string
        terms?: string
    }
}

export default {
    en: {
        main: {
            title: 'Terms and Conditions',
            terms: 'Terms',
            description:
                'Consider the following points for optimal use of E-Comm services and applications.',
            footer: 'By using the platform, you acknowledge that you have read, understood, and agreed to abide by these Terms and Conditions.',
            back: 'Back to top',
            tableOfContent: 'Table of content',
        },
        '1': {
            title: 'Registration and Account Security',
            items: [
                'Customers must create an account to access and use the platform’s services.',
                'Customers are responsible for maintaining the confidentiality of their account credentials and ensuring all provided information is accurate and up to date.',
                'The company reserves the right to suspend or terminate accounts that violate platform policies or engage in fraudulent activities.',
            ],
            footer: undefined,
        },
        '2': {
            title: 'Orders and Payments',
            items: [
                'Customers can place orders through the platform and must ensure that payment details provided are valid and authorized.',
                'The company offers various payment options, and transactions are processed securely through third-party payment providers.',
                'Once an order is placed, customers may not modify or cancel it unless permitted under the platform’s [Cancellation Policy] (if applicable).',
            ],
            footer: undefined,
        },
        '3': {
            title: 'Shipping and Delivery',
            items: [
                'Estimated delivery times are provided at the time of purchase and may vary based on location, seller availability, and external factors.',
                'Customers must ensure that the provided delivery address is correct and accessible. The company is not responsible for orders delivered to incorrect addresses due to customer error.',
                'If a customer is unavailable at the time of delivery, the order may be rescheduled as per the platform’s [Delivery Policy].',
            ],
            footer: '📌 For detailed information, please refer to our [Delivery Policy].',
        },
        '4': {
            title: 'Returns and Refunds',
            items: [
                'Customers can request returns and refunds as per the return policy specified for each product. Some products may be non-returnable due to hygiene, personalization, or other restrictions.',
                'Refunds are processed after verification of the returned item, and the amount will be credited through the original payment method or store credit.',
                'Items that are damaged due to customer misuse or returned after the allowed return period may not be eligible for refunds.',
            ],
            footer: 'For more details, please refer to our [Return Policy].',
        },
        '5': {
            title: 'Customer Responsibilities',
            items: [
                'Customers must use the platform responsibly and refrain from engaging in fraudulent activities, harassment, or misconduct towards sellers and delivery personnel.',
                'Any issues with orders must be reported to customer support within the designated time frame for resolution.',
                'The company reserves the right to take necessary actions, including account suspension, against customers who violate platform rules.',
            ],
            footer: undefined,
        },
        '6': {
            title: 'Privacy and Data Protection',
            items: [
                'The company collects and processes customer data in accordance with its privacy policy to enhance user experience and ensure secure transactions.',
                'Customer data will not be shared with third parties without consent, except as required for order fulfillment or legal obligations.',
            ],
            footer: 'For full details on how we handle customer data, please review our [Privacy Policy].',
        },
        '7': {
            title: 'Liability and Disclaimers',
            items: [
                'The company acts as an intermediary between sellers and customers and is not liable for product quality, delays, or misrepresentation by sellers.',
                'The company is not responsible for any damages resulting from unauthorized access to customer accounts due to negligence.',
            ],
            footer: undefined,
        },
        '8': {
            title: 'Changes to Terms and Conditions',
            items: [
                'The company reserves the right to modify these terms at any time. Continued use of the platform implies acceptance of updated terms.',
                'Customers will be notified of significant changes via email or platform notifications.',
            ],
            footer: undefined,
        },
        '9': {
            title: 'Policy References',
            items: [
                'For more information, please refer to our detailed policies: 📌 [Return Policy] – Information on returnable and non-returnable products, refund eligibility, and process.',
                '📌 [Delivery Policy] – Estimated delivery times, shipping charges, and rescheduling conditions.',
                '📌 [Privacy Policy] – How we collect, process, and protect your data.',
            ],
            footer: undefined,
        },
    },
    'fa-AF': {
        main: {
            title: 'شرایط و ضوابط',
            description:
                'نکات زیر را برای استفاده بهینه از خدمات و برنامه‌های چهارسوق در نظر بگیرید.',
            footer: 'با استفاده از این پلتفرم، شما تأیید می‌کنید که این شرایط و ضوابط را خوانده، درک کرده و با آن موافق می‌باشید.',
            back: 'بازگشت به بالا',
            tableOfContent: 'فهرست مطالب',
            terms: 'شرایط',
        },
        '1': {
            title: 'ثبت‌نام و مصونیت حساب',
            items: [
                'مشتریان باید برای دسترسی و استفاده از خدمات پلتفرم یک حساب کاربری ایجاد کنند.',
                'مشتریان مسئول حفظ محرمیت معلومات حساب خود بوده و باید اطمینان حاصل کنند که تمام معلومات ارائه‌شده دقیق و به‌روز می‌باشد.',
                'شرکت حق دارد حساب‌هایی را که مقررات پلتفرم را نقض می‌کنند یا در فعالیت‌های متقلبانه دخیل اند، به حالت تعلیق درآورده یا مسدود نماید.',
            ],
            footer: undefined,
        },
        '2': {
            title: 'سفارشات و پرداخت‌ها',
            items: [
                'مشتریان می‌توانند از طریق پلتفرم سفارش دهند و باید اطمینان حاصل کنند که جزئیات پرداخت ارائه‌شده معتبر و مجاز می‌باشد.',
                'شرکت گزینه‌های مختلف پرداخت را ارائه می‌کند و معاملات از طریق ارائه‌دهندگان پرداخت شخص ثالث به‌گونه‌ی مصون پردازش می‌شوند.',
                'پس از ثبت سفارش، مشتریان نمی‌توانند آن را تغییر داده یا لغو کنند، مگر اینکه طبق [پالیسی لغو سفارش] اجازه داده شود.',
            ],
            footer: undefined,
        },
        '3': {
            title: 'ارسال و تحویل',
            items: [
                'اوقات تخمینی تحویل در هنگام خرید ارائه می‌شود و ممکن است بسته به موقعیت، دسترسی فروشنده و عوامل خارجی تغییر کند.',
                'مشتریان باید اطمینان حاصل کنند که آدرس تحویل ارائه‌شده دقیق و قابل دسترس می‌باشد. شرکت مسئولیت سفارش‌هایی را که به دلیل اشتباه مشتری به آدرس نادرست ارسال شده‌اند، به عهده نمی‌گیرد.',
                'اگر مشتری در زمان تحویل در دسترس نباشد، ممکن است سفارش مطابق [پالیسی تحویل] مجدداً زمان‌بندی گردد.',
            ],
            footer: '📌 برای معلومات بیشتر، لطفاً به [پالیسی تحویل] مراجعه کنید.',
        },
        '4': {
            title: 'بازگشت و بازپرداخت',
            items: [
                'مشتریان می‌توانند مطابق پالیسی بازگشت تعیین‌شده برای هر محصول، درخواست بازگشت و بازپرداخت نمایند. بعضی از محصولات به دلیل مسائل صحی، شخصی‌سازی یا سایر محدودیت‌ها غیرقابل بازگشت می‌باشند.',
                'بازپرداخت پس از تأیید کالای بازگشتی پردازش شده و مقدار آن از طریق روش اصلی پرداخت یا کردیت فروشگاه به حساب مشتری واریز می‌شود.',
                'کالاهایی که به دلیل استفاده‌ی نادرست مشتری آسیب دیده‌اند یا بعد از مدت مجاز بازگشت داده شده‌اند، ممکن است واجد شرایط بازپرداخت نباشند.',
            ],
            footer: 'برای جزئیات بیشتر، لطفاً به [پالیسی بازگشت] مراجعه کنید.',
        },
        '5': {
            title: 'مسئولیت‌های مشتریان',
            items: [
                'مشتریان باید از پلتفرم به‌طور مسئولانه استفاده کنند و از دخیل شدن در فعالیت‌های متقلبانه، آزار و اذیت یا سوءرفتار با فروشندگان و کارکنان تحویل خودداری نمایند.',
                'هرگونه مشکل در سفارشات باید در بازه زمانی مشخص به پشتیبانی مشتریان گزارش شود تا حل و فصل گردد.',
                'شرکت این حق را دارد که اقدامات لازم از جمله تعلیق حساب را علیه مشتریانی که قوانین پلتفرم را نقض می‌کنند، اتخاذ نماید.',
            ],
            footer: undefined,
        },
        '6': {
            title: 'حریم خصوصی و حفاظت از معلومات',
            items: [
                'شرکت معلومات مشتریان را مطابق با پالیسی حریم خصوصی خود جمع‌آوری و پردازش می‌کند تا تجربه‌ی کاربری را بهبود بخشد و معاملات مصون را تضمین نماید.',
                'معلومات مشتریان بدون رضایت آن‌ها با اشخاص ثالث شریک ساخته نخواهد شد، مگر در مواردی که برای تکمیل سفارش یا بر اساس الزامات قانونی ضروری باشد.',
            ],
            footer: 'برای جزئیات کامل درباره‌ی نحوه‌ی رسیدگی به معلومات مشتریان، لطفاً [پالیسی حریم خصوصی] ما را مطالعه کنید.',
        },
        '7': {
            title: 'مسئولیت و سلب مسئولیت',
            items: [
                'شرکت به‌عنوان واسطه بین فروشندگان و مشتریان عمل می‌کند و مسئول کیفیت محصولات، تأخیرها یا معلومات نادرست ارائه‌شده توسط فروشندگان نمی‌باشد.',
                'شرکت مسئول زیان‌هایی که به دلیل دسترسی غیرمجاز به حساب مشتریان ناشی از بی‌احتیاطی آن‌ها اتفاق افتاده است، نمی‌باشد.',
            ],
            footer: undefined,
        },
        '8': {
            title: 'تعدیلات در شرایط و ضوابط',
            items: [
                'شرکت حق دارد که این شرایط را در هر زمان تعدیل نماید. ادامه‌ی استفاده از پلتفرم به معنی پذیرش شرایط جدید می‌باشد.',
                'مشتریان از طریق ایمیل یا اطلاعیه‌های پلتفرم در مورد تغییرات مهم آگاه خواهند شد.',
            ],
            footer: undefined,
        },
        '9': {
            title: 'مراجعات به پالیسی‌ها',
            items: [
                'برای معلومات بیشتر، لطفاً به پالیسی‌های تفصیلی ما مراجعه کنید:',
                '📌 [پالیسی بازگشت] – معلومات درباره‌ی محصولات قابل بازگشت و غیرقابل بازگشت، شرایط بازپرداخت و روند آن.',
                '📌 [پالیسی تحویل] – اوقات تخمینی تحویل، هزینه‌های ارسال و شرایط زمان‌بندی مجدد.',
                '📌 [پالیسی حریم خصوصی] – نحوه‌ی جمع‌آوری، پردازش و حفاظت از معلومات شما.',
            ],
            footer: undefined,
        },
    },
    ps: {
        main: {
            title: 'شرایط او مقررات',
            description:
                'د چهارسوق خدماتو او غوښتنلیکونو څخه د غوره ګټې اخیستنې لپاره لاندې ټکي په پام کې ونیسئ.',
            footer: 'د پلتفرم په کارولو سره، تاسو تاییدوئ چې تاسو دا شرایط او ضوابط لوستي، درک کړي او ورسره موافق یاست.',
            back: 'بېرته پورته',
            tableOfContent: 'د محتوا لست',
            terms: 'شرایط',
        },
        '1': {
            title: 'را ثبتول او د حساب امنیت',
            items: [
                'پېرودونکي باید د پلتفرم خدماتو ته د لاسرسي او استفادې لپاره حساب ثبت کړي.',
                'پېرودونکي مسؤل دي چې د خپل حساب معلومات محرم وساتي او ډاډ ترلاسه کړي چې ټول ورکړل شوي معلومات کره او تازه دي.',
                'شرکت حق لري هغه حسابونه وځنډوي یا بند کړي چې د پلتفرم پالیسۍ نقضوي یا په فریبکارانه فعالیتونو کې ښکېل وي.',
            ],
            footer: undefined,
        },
        '2': {
            title: 'سفارښتونه او تادیات',
            items: [
                'پېرودونکي کولی شي د پلتفرم له لارې سفارښتونه وکړي او باید ډاډ ترلاسه کړي چې د ورکړل شوې تادیې معلومات معتبر او تایید شوي دي.',
                'شرکت بېلابېل تادیاتي اختیارونه وړاندې کوي، او معاملې د دریمې ډلې د تادیې چمتو کونکو له لارې په خوندي ډول پروسس کېږي.',
                'یو ځل چې سفارښت ثبت شي، پېرودونکي نشي کولی هغه تعدیل یا لغوه کړي، مګر که د پلتفرم [د لغوه کولو پالیسۍ] مطابق اجازه ورکړل شوې وي.',
            ],
            footer: undefined,
        },
        '3': {
            title: 'لېږد او تحویل',
            items: [
                'اټکل شوي د تحویل وختونه د پېرود پر مهال وړاندې کېږي او ممکن د ځای، د پلورونکي شتون او بهرنیو عواملو پورې اړه ولري.',
                'پېرودونکي باید ډاډ ترلاسه کړي چې ورکړل شوی د تحویل پته سمه او د لاسرسي وړ ده. شرکت د هغو سفارښتونو مسؤلیت نه لري چې د پېرودونکي د تېروتنې له امله ناسمې پتې ته استول شوي وي.',
                'که چیرې پېرودونکی د تحویل پر مهال شتون ونلري، سفارښت ممکن د پلتفرم [د تحویل پالیسۍ] مطابق بیا مهالویش شي.',
            ],
            footer: '📌 د لا زیاتو معلوماتو لپاره، مهرباني وکړئ زموږ [د تحویل پالیسۍ] ته مراجعه وکړئ.',
        },
        '4': {
            title: 'بېرته ستنول او بیرته ورکول',
            items: [
                'پېرودونکي کولی شي د هر محصول لپاره د ټاکل شوې د بېرته ستنولو پالیسۍ مطابق، د بېرته ستنولو یا بیرته ورکولو غوښتنه وکړي. ځینې محصولات د حفظ الصحې، شخصي کولو یا نورو محدودیتونو له امله بېرته نه شي ستنېدلی.',
                'بیرته ورکول یوازې د بېرته ستنول شوي توکي تر تایید وروسته ترسره کېږي، او اندازه به د اصلي تادیې طریقې له لارې یا د پلورنځي کریډیټ بڼه ورکړل شي.',
                'هغه توکي چې د پېرودونکي د ناسمې استفادې له امله زیانمن شوي یا د بېرته ستنولو له ټاکل شوي مودې وروسته وړاندې شوي وي، ممکن د بیرته ورکولو وړ نه وي.',
            ],
            footer: 'د لا زیاتو معلوماتو لپاره، مهرباني وکړئ زموږ [د بېرته ستنولو پالیسۍ] ته مراجعه وکړئ.',
        },
        '5': {
            title: 'د مشتریانو مسؤلیتونه',
            items: [
                'مشتریان باید له پلتفرم څخه په مسئولانه ډول استفاده وکړي او د پلورونکو او د تحویل پرسونل سره د فریبکارانه فعالیتونو، ځورونې یا ناسم چلند څخه ډډه وکړي.',
                'هر ډول ستونزې په سفارشاتو کې باید په ټاکلي وخت کې د مراجعې لپاره د پیرودونکو ملاتړ ته راپور شي.',
                'شرکت دا حق لري چې د پلتفرم قوانینو د سرغړونکو مشتریانو پر ضد اړینې ګامونه ونیسي، لکه د حساب تعلیق.',
            ],
            footer: undefined,
        },
        '6': {
            title: 'محرمیت او د معلوماتو ساتنه',
            items: [
                'شرکت د خپل محرمیت پالیسۍ مطابق، د پېرودونکو معلومات راټولوي او پروسس کوي، ترڅو د کاروونکو تجربه ښه کړي او مصؤن معاملې یقیني کړي.',
                'د پېرودونکو معلومات به د دوی له رضایت پرته له دریمو اړخونو سره نه شریک کېږي، پرته له دې چې د سفارښت د تکمیل یا قانوني اړتیاوو لپاره لازم وي.',
            ],
            footer: 'د دې تفصیلي معلوماتو لپاره چې موږ د پېرودونکو معلومات څنګه اداره کوو، مهرباني وکړئ زموږ [د محرمیت پالیسۍ] مطالعه کړئ.',
        },
        '7': {
            title: 'مسؤلیتونه او سلب مسؤلیت',
            items: [
                'شرکت د پلورونکو او پېرودونکو ترمنځ د منځګړي په توګه عمل کوي او د محصول کیفیت، ځنډونو، یا د پلورونکو له خوا د ناسمو معلوماتو مسؤلیت نه لري.',
                'شرکت د هغو زیانونو مسؤلیت نه لري چې د پېرودونکو د بې‌پروایۍ له امله د دوی حساب ته د غیرمجاز لاسرسي پایله وي.',
            ],
            footer: undefined,
        },
        '8': {
            title: 'د شرایطو او ضوابطو تعدیلات',
            items: [
                'شرکت حق لري چې دا شرایط او ضوابط هر وخت تعدیل کړي. د پلتفرم دوامداره استفاده د نوي شرایطو د منلو معنی لري.',
                'پېرودونکي به د مهمو بدلونونو په اړه د بریښنالیک یا د پلتفرم د خبرتیاو له لارې خبر کړای شي.',
            ],
            footer: undefined,
        },
        '9': {
            title: 'د پالیسۍ مراجع',
            items: [
                'د لا زیاتو معلوماتو لپاره، مهرباني وکړئ زموږ تفصیلي پالیسۍ مطالعه کړئ:',
                '📌 [د بېرته ستنولو پالیسۍ] – د بېرته ستنیدونکو او نه ستنیدونکو محصولاتو، د بیرته ورکولو شرایطو او بهیر معلومات.',
                '📌 [د تحویل پالیسۍ] – د تخميني تحویل وختونه، د لېږد فیسونه او د بیا مهالویش شرایط.',
                '📌 [د محرمیت پالیسۍ] – څنګه موږ ستاسو معلومات راټولوو، پروسس کوو او ساتو.',
            ],
            footer: undefined,
        },
    },
}

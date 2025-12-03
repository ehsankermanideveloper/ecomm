interface FaqItem {
    id: number
    question: string
    answer: string
    questionDate?: string
    answerDate?: string
}

export default function ProductFaq() {
    const faqList = [
        {
            id: 0,
            question: 'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود.',
            questionDate: '18 دی 1402',
            answerDate: '20 دی 1402',
        },
        {
            id: 1,
            question: 'آیا این محصول گارانتی دارد؟',
            answer: 'بله، این محصول دارای گارانتی اصل بودن کالا است.',
            questionDate: '15 دی 1402',
            answerDate: '17 دی 1402',
        },
        {
            id: 2,
            question: 'چگونه باید از این محصول استفاده کنم؟',
            answer: 'برای استفاده بهینه، محصول را طبق دستورالعمل روی سطح تمیز قرار دهید و اجازه دهید خشک شود.',
            questionDate: '12 دی 1402',
            answerDate: '14 دی 1402',
        },
        {
            id: 3,
            question: 'آیا این محصول برای کودکان مناسب است؟',
            answer: 'این محصول برای استفاده بزرگسالان طراحی شده و باید دور از دسترس کودکان نگهداری شود.',
            questionDate: '10 دی 1402',
            answerDate: '12 دی 1402',
        },
        {
            id: 4,
            question: 'ابعاد بسته‌بندی چقدر است؟',
            answer: 'ابعاد بسته‌بندی استاندارد ۲۰x۱۵x۵ سانتی‌متر است.',
            questionDate: '8 دی 1402',
            answerDate: '10 دی 1402',
        },
    ]

    if (!faqList || faqList.length === 0) return null

    const openFaqCount = 3 // تعداد سوالات باز پیش‌فرض

    return (
        <div className="flex flex-col gap-3">
            <span className="text-base font-bold text-grayscale-950 md:text-lg">
                سوالات متداول
            </span>

            <ul className="flex w-full flex-col gap-3">
                {faqList.slice(0, openFaqCount).map((faq) => (
                    <li
                        key={faq.id}
                        className="flex flex-col gap-3 border-b border-grayscale-200 pb-4 last:border-0"
                    >
                        <div className="flex flex-col gap-2">
                            {faq.questionDate && (
                                <span className="text-xs font-semibold text-grayscale-700">
                                    {faq.questionDate}
                                </span>
                            )}
                            <span className="text-sm font-semibold text-grayscale-950">
                                سوال: {faq.question}
                            </span>
                        </div>
                        <div className="flex flex-col gap-2">
                            {faq.answerDate && (
                                <span className="text-xs font-semibold text-grayscale-700">
                                    {faq.answerDate}
                                </span>
                            )}
                            <span className="text-sm font-normal text-grayscale-800">
                                <span className="font-semibold text-grayscale-950">
                                    پاسخ:
                                </span>{' '}
                                {faq.answer}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>

            {faqList.length > openFaqCount && (
                <div className="flex flex-col gap-3">
                    {/* نمایش سوالات اضافی در حالت باز */}
                    <ul className="flex w-full flex-col gap-4">
                        {faqList.slice(openFaqCount).map((faq) => (
                            <li
                                key={faq.id}
                                className="flex flex-col gap-3 border-b border-grayscale-200 pb-4 last:border-0"
                            >
                                <div className="flex flex-col gap-2">
                                    {faq.questionDate && (
                                        <span className="text-xs font-semibold text-grayscale-700">
                                            {faq.questionDate}
                                        </span>
                                    )}
                                    <span className="text-sm font-semibold text-grayscale-950">
                                        سوال: {faq.question}
                                    </span>
                                </div>
                                <div className="flex flex-col gap-2">
                                    {faq.answerDate && (
                                        <span className="text-xs font-semibold text-grayscale-700">
                                            {faq.answerDate}
                                        </span>
                                    )}
                                    <span className="text-sm font-normal text-grayscale-800">
                                        <span className="font-semibold text-grayscale-950">
                                            پاسخ:
                                        </span>{' '}
                                        {faq.answer}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>

                    {/* دکمه‌های انتهای بخش */}
                    <div className="flex items-center gap-4">
                        <a
                            href="#"
                            className="inline-flex items-center justify-center rounded-md border border-grayscale-300 bg-base-white px-4 py-2 text-sm font-semibold text-grayscale-700 hover:bg-gray-50"
                        >
                            مشاهده همه پرسش‌ها ({faqList.length})
                        </a>
                        <a
                            href="#"
                            className="inline-flex items-center justify-center rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
                        >
                            پرسش خود را بپرسید
                        </a>
                    </div>
                </div>
            )}
        </div>
    )
}

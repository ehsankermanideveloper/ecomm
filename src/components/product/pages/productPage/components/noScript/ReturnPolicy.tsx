export default function ReturnPolicy() {
    return (
        <div className="flex flex-col gap-3">
            <span className="text-base font-bold text-grayscale-950 md:text-lg">
                سیاست بازگشت کالا
            </span>
            <div className="flex flex-col">
                <span className="block text-sm text-grayscale-800">
                    این کالا را می‌توان به هر فروشگاه ۴سوق یا وب‌سایت 4Sough.com
                    بازگرداند.
                </span>
                <span className="block text-sm text-grayscale-800">
                    این کالا باید ظرف ۹۰ روز از تاریخ خرید حضوری، ارسال، تحویل
                    توسط پیک Shipt، یا آماده‌سازی برای دریافت بازگردانده شود.
                </span>
                <span className="block text-sm text-grayscale-800">
                    برای اطلاعات کامل،{' '}
                    <a
                        href="/policy#return"
                        className="text-sm text-primary-600 underline"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        سیاست بازگشت کالا
                    </a>{' '}
                    را مشاهده کنید.
                </span>
            </div>
        </div>
    )
}

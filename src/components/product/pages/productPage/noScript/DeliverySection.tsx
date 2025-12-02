export default function DeliverySection() {
    return (
        <section className="flex flex-col gap-3">
            <span className="text-base font-semibold text-grayscale-700">
                روش‌های ارسال
            </span>

            <ul className="grid grid-cols-3 gap-4">
                <li className="col-span-3 flex flex-col items-center gap-3 rounded-xl border border-grayscale-200 bg-base-white p-4 text-grayscale-950">
                    <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V7M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"
                        />
                    </svg>
                    <span className="text-xs font-semibold md:text-sm">
                        ارسال استاندارد رایگان توسط «قاصد»
                    </span>
                </li>
            </ul>
        </section>
    )
}

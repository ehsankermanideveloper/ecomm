import { GetProductBySlugResult } from '@/queries/product/useProductData'
import ContainerPrimary from '@/components/containers/primary'
import {
    RefreshLeftSquare,
    Profile2User,
    ShieldTick,
    NoteRemove,
    Box,
    Clock,
    Moneys,
} from 'iconsax-react'
import { PiHourglassSimpleHighDuotone } from 'react-icons/pi'

interface IProps {
    productSSR: GetProductBySlugResult
}

export default function ServerProductPage({ productSSR }: IProps) {
    const p = productSSR.product
    const instances = productSSR.instances
    const attributes = productSSR.attributes
    const suggestedInstances = productSSR.suggestedProductInstances

    if (!p) {
        return <div>محصول یافت نشد</div>
    }

    const price = suggestedInstances?.[0]?.price
    const currencySymbol =
        suggestedInstances?.[0]?.formattedPrice?.fixed?.currency?.symbol ||
        'AFN'
    const imageUrl = p.galleries?.[0]?.file?.link

    // Sample FAQ list for demo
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
    ]

    return (
        <ContainerPrimary>
            <section className="flex flex-col gap-16 px-16 pb-16">
                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12 pt-6">
                        {/* Breadcrumb */}
                        <div className="mb-5 flex flex-row items-center justify-start gap-2 overflow-x-auto whitespace-nowrap text-sm text-grayscale-600">
                            <a href="/" className="no-underline">
                                صفحه اصلی
                            </a>
                            {p.category?.hierarchyCategories?.map(
                                (cat, index) => (
                                    <div
                                        key={cat.slug}
                                        className="flex items-center gap-2"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            className="rotate-180"
                                        >
                                            <path
                                                d="M2.99994 8.00181L12.9981 7.99989M12.9981 7.99989L10.3063 5.30712M12.9981 7.99989L10.3063 10.6927"
                                                stroke="#4B737E"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <a
                                            href={`/search/${cat.slug}`}
                                            className="no-underline"
                                        >
                                            {cat.name}
                                        </a>
                                    </div>
                                )
                            )}
                            <div className="flex items-center gap-2">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    className="rotate-180"
                                >
                                    <path
                                        d="M2.99994 8.00181L12.9981 7.99989M12.9981 7.99989L10.3063 5.30712M12.9981 7.99989L10.3063 10.6927"
                                        stroke="#4B737E"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                <span className="text-grayscale-950">
                                    {p.name}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* سمت چپ - Product Gallery + ProductData + Sellers */}
                    <div className="col-span-7">
                        {/* Product Gallery */}
                        <div className="flex gap-5">
                            {/* Thumbnails */}
                            <div className="flex flex-col gap-3">
                                {p.galleries
                                    ?.slice(0, 3)
                                    .map((gallery, idx) => (
                                        <div
                                            key={idx}
                                            className={`h-[138px] w-[138px] overflow-hidden rounded-2xl bg-gray-100 ${
                                                idx === 0
                                                    ? 'border-2 border-blue-500'
                                                    : 'border-2 border-transparent'
                                            }`}
                                        >
                                            <img
                                                src={gallery.file?.link}
                                                alt={`Thumbnail ${idx}`}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                    ))}
                            </div>

                            {/* Main Image */}
                            {imageUrl ? (
                                <div className="relative box-border h-[550px] flex-1 rounded-[20px] bg-gray-100 p-5">
                                    <img
                                        src={imageUrl}
                                        alt={p.name}
                                        className="h-full w-full rounded-lg object-contain"
                                    />
                                </div>
                            ) : null}
                        </div>

                        {/* ProductData Section - زیر عکس */}
                        <div className="mt-8 flex flex-col gap-5">
                            {/* Services */}
                            <ul className="grid grid-cols-4 items-center justify-between gap-6">
                                <li className="col-span-2 flex flex-col items-center gap-3 px-4 md:col-span-1">
                                    <div className="flex items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100 p-2 text-primary-600">
                                        <Box size={32} />
                                    </div>
                                    <span className="text-sm text-grayscale-800">
                                        ارسال رایگان
                                    </span>
                                </li>
                                <li className="col-span-2 flex flex-col items-center gap-3 px-4 md:col-span-1">
                                    <div className="flex items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100 p-2 text-primary-600">
                                        <Clock size={32} />
                                    </div>
                                    <span className="text-sm text-grayscale-800">
                                        تحویل فوری در هرات
                                    </span>
                                </li>
                                <li className="col-span-2 flex flex-col items-center gap-3 px-4 md:col-span-1">
                                    <div className="flex items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100 p-2 text-primary-600">
                                        <Moneys size={32} />
                                    </div>
                                    <span className="text-sm text-grayscale-800">
                                        پرداخت در محل
                                    </span>
                                </li>
                                <li className="col-span-2 flex flex-col items-center gap-3 px-4 md:col-span-1">
                                    <div className="flex items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100 p-2 text-primary-600">
                                        <PiHourglassSimpleHighDuotone
                                            size={32}
                                        />
                                    </div>
                                    <span className="text-sm text-grayscale-800">
                                        فروش ۲۴ ساعته
                                    </span>
                                </li>
                            </ul>

                            <hr className="border-gray-200" />

                            {/* About Item Title */}
                            <span className="text-xl font-bold text-grayscale-950">
                                درباره این محصول
                            </span>

                            {/* Highlights */}
                            {p.highlights && p.highlights.length > 0 && (
                                <>
                                    <div className="flex flex-col gap-3">
                                        <span className="text-base font-bold text-grayscale-950 md:text-lg">
                                            نکات برجسته
                                        </span>
                                        <ul className="list-disc space-y-3 ps-5">
                                            {p.highlights
                                                .slice(0, 5)
                                                .map((item, index) => (
                                                    <li
                                                        key={index}
                                                        className="text-sm text-grayscale-800 md:text-base"
                                                    >
                                                        {item}
                                                    </li>
                                                ))}
                                        </ul>
                                        {p.highlights.length > 5 && (
                                            <span className="text-sm text-grayscale-600">
                                                و {p.highlights.length - 5} نکته
                                                دیگر...
                                            </span>
                                        )}
                                    </div>
                                    <hr className="border-gray-200" />
                                </>
                            )}

                            {/* Product Description */}
                            <div className="flex flex-col gap-3">
                                <span className="text-base font-bold text-grayscale-950 md:text-lg">
                                    توضیحات
                                </span>
                                {p.description?.html ? (
                                    <div
                                        className="whitespace-pre-line text-sm text-grayscale-800 md:text-base"
                                        dangerouslySetInnerHTML={{
                                            __html: p.description.html,
                                        }}
                                    />
                                ) : (
                                    <p className="text-sm text-grayscale-600">
                                        توضیحاتی موجود نیست
                                    </p>
                                )}
                            </div>

                            <hr className="border-gray-200" />

                            {/* Specifications */}
                            {suggestedInstances?.[0]?.fieldsValue &&
                                suggestedInstances[0].fieldsValue.length >
                                    0 && (
                                    <>
                                        <div className="flex flex-col gap-3">
                                            <span className="text-base font-bold text-grayscale-950 lg:text-lg">
                                                ویژگی‌ها
                                            </span>
                                            <ul className="flex w-full flex-col gap-3 text-wrap">
                                                {suggestedInstances[0].fieldsValue
                                                    .filter(
                                                        (item) =>
                                                            item?.options?.filter(
                                                                (option) =>
                                                                    [
                                                                        'ندارد',
                                                                        'خیر',
                                                                    ].includes(
                                                                        option?.name?.trim()
                                                                    ) ||
                                                                    [
                                                                        'ندارد',
                                                                        'خیر',
                                                                    ].includes(
                                                                        option?.value?.trim()
                                                                    )
                                                            ).length === 0
                                                    )
                                                    .slice(0, 5)
                                                    .map(
                                                        ({
                                                            id,
                                                            field,
                                                            type,
                                                            options,
                                                        }) => (
                                                            <li
                                                                className="flex items-center gap-2 capitalize"
                                                                key={`specification-item-${id}`}
                                                            >
                                                                <span className="w-56 min-w-56 text-sm font-normal text-grayscale-700 md:text-base">
                                                                    {
                                                                        field?.name
                                                                    }
                                                                    :
                                                                </span>
                                                                <span className="text-wrap text-sm font-semibold text-grayscale-950 md:text-base">
                                                                    {(type ===
                                                                        'select' ||
                                                                        type ===
                                                                            'text' ||
                                                                        type ===
                                                                            'multi_select') &&
                                                                        options
                                                                            ?.map(
                                                                                (
                                                                                    item
                                                                                ) =>
                                                                                    item?.name ??
                                                                                    item?.value
                                                                            )
                                                                            .join(
                                                                                ', '
                                                                            )}
                                                                </span>
                                                                {type ===
                                                                    'color' &&
                                                                    options?.map(
                                                                        (
                                                                            item
                                                                        ) => (
                                                                            <div
                                                                                key={
                                                                                    item?.name
                                                                                }
                                                                                className="size-4 rounded-full md:size-5"
                                                                                style={{
                                                                                    backgroundColor:
                                                                                        item?.value,
                                                                                }}
                                                                            />
                                                                        )
                                                                    )}
                                                            </li>
                                                        )
                                                    )}
                                            </ul>
                                            {suggestedInstances[0].fieldsValue
                                                .length > 5 && (
                                                <span className="text-sm text-grayscale-600">
                                                    و{' '}
                                                    {suggestedInstances[0]
                                                        .fieldsValue.length -
                                                        5}{' '}
                                                    ویژگی دیگر...
                                                </span>
                                            )}
                                        </div>
                                        <hr className="border-gray-200" />
                                    </>
                                )}

                            {/* ReturnPolicy */}
                            <div className="flex flex-col gap-3">
                                <span className="text-base font-bold text-grayscale-950 md:text-lg">
                                    سیاست بازگشت کالا
                                </span>
                                <div className="flex flex-col gap-2">
                                    <span className="block text-sm text-grayscale-800">
                                        محصولات دارای گارانتی اصل بودن کالا
                                        هستند.
                                    </span>
                                    <span className="block text-sm text-grayscale-800">
                                        امکان بازگشت کالا در صورت وجود مشکل یا
                                        مغایرت با مشخصات اعلام شده وجود دارد.
                                    </span>
                                    <span className="block text-sm text-grayscale-800">
                                        برای اطلاعات بیشتر به صفحه{' '}
                                        <a
                                            href="/policy#return"
                                            className="text-sm text-primary-600 underline"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            سیاست بازگشت
                                        </a>{' '}
                                        مراجعه کنید.
                                    </span>
                                </div>
                            </div>

                            <hr className="border-gray-200" />

                            {/* ProductFaq */}
                            {faqList && faqList.length > 0 && (
                                <div className="flex flex-col gap-3">
                                    <span className="text-base font-bold text-grayscale-950 md:text-lg">
                                        سوالات متداول
                                    </span>
                                    <ul className="flex w-full flex-col gap-4">
                                        {faqList.slice(0, 3).map((faq) => (
                                            <li
                                                key={faq.id}
                                                className="flex flex-col gap-2"
                                            >
                                                <span className="text-sm font-semibold text-grayscale-950">
                                                    {faq.question}
                                                </span>
                                                <span className="text-sm text-grayscale-800">
                                                    {faq.answer}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                    {faqList.length > 3 && (
                                        <span className="text-sm text-grayscale-600">
                                            و {faqList.length - 3} سوال دیگر...
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Sellers */}
                        {suggestedInstances &&
                            suggestedInstances.length > 1 && (
                                <div className="mt-8 flex flex-col gap-3">
                                    <span className="text-base font-bold text-grayscale-950 md:text-lg">
                                        سایر فروشندگان
                                    </span>
                                    <div className="flex flex-col gap-4">
                                        {suggestedInstances
                                            .slice(0, 3)
                                            .map((seller, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <img
                                                            className="h-12 w-12 rounded-full"
                                                            src="/images/product/seller-default.png"
                                                            alt="shop"
                                                        />
                                                        <div>
                                                            <span className="text-sm font-semibold text-grayscale-950">
                                                                {seller.store
                                                                    ?.name ||
                                                                    'فروشگاه'}
                                                            </span>
                                                            <span className="block text-xs text-grayscale-600">
                                                                {seller.store
                                                                    ?.storeSalesCount ||
                                                                    0}{' '}
                                                                فروش
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="text-left">
                                                        <span className="text-sm font-bold text-primary-600">
                                                            {seller.price?.toLocaleString(
                                                                'fa-AF'
                                                            )}{' '}
                                                            {currencySymbol}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            )}
                    </div>

                    {/* سمت راست - ProductInfo */}
                    <div className="col-span-5 pr-2">
                        {/* Product Info */}
                        <div className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-md">
                            {/* Product Title Section */}
                            <section className="flex gap-4">
                                <div className="flex flex-1 flex-col gap-4">
                                    <div className="flex flex-1 flex-col gap-2">
                                        {p.brand?.title && (
                                            <span className="text-base font-semibold text-warning-600 underline">
                                                {p.brand.title}
                                            </span>
                                        )}
                                        <h1 className="line-clamp-2 text-lg font-semibold text-grayscale-950 md:text-xl">
                                            {p.name}
                                        </h1>
                                    </div>

                                    {/* Rating */}
                                    <div className="flex items-center gap-2">
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <svg
                                                    key={star}
                                                    className="h-4 w-4 text-yellow-400"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                        <span className="text-sm text-grayscale-600">
                                            0 نظر
                                        </span>
                                    </div>

                                    {/* Price */}
                                    {price && (
                                        <div className="hidden md:block">
                                            <span className="text-2xl font-bold text-grayscale-950">
                                                {price.toLocaleString('fa-AF')}{' '}
                                                {currencySymbol}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Right side icons */}
                                <div className="hidden flex-col gap-4 lg:flex">
                                    <button className="flex h-11 w-11 items-center justify-center rounded-full bg-base-white text-grayscale-600 shadow-sm">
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
                                                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                            />
                                        </svg>
                                    </button>

                                    <button className="flex h-11 w-11 items-center justify-center rounded-full bg-base-white text-grayscale-600 shadow-sm">
                                        <svg
                                            className="h-6 w-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle cx={18} cy={5} r={3} />
                                            <circle cx={6} cy={12} r={3} />
                                            <circle cx={18} cy={19} r={3} />
                                            <path d="m8.59 13.51 6.83 3.98" />
                                            <path d="m15.41 6.51-6.82 3.98" />
                                        </svg>
                                    </button>

                                    <button className="flex h-11 w-11 items-center justify-center rounded-full bg-base-white text-grayscale-600 shadow-sm">
                                        <NoteRemove size="24" />
                                    </button>
                                </div>
                            </section>

                            {/* Separator */}
                            <hr className="border-gray-200" />

                            {/* Attributes if not simple product */}
                            {p &&
                                !p.isSimpleProduct &&
                                attributes &&
                                attributes.length > 0 && (
                                    <>
                                        <ul className="flex flex-col gap-6">
                                            {attributes.map((item, index) => (
                                                <li key={index}>
                                                    {item?.field.type ===
                                                        'select' && (
                                                        <div className="flex flex-col gap-2">
                                                            <span className="text-sm font-medium text-grayscale-950">
                                                                {
                                                                    item.field
                                                                        .name
                                                                }
                                                            </span>
                                                            <div className="flex flex-wrap gap-2">
                                                                {item.value?.map(
                                                                    (
                                                                        option
                                                                    ) => (
                                                                        <button
                                                                            key={
                                                                                option.optionId
                                                                            }
                                                                            className="rounded-lg border border-grayscale-300 px-3 py-2 text-sm hover:border-primary-500"
                                                                        >
                                                                            {
                                                                                option.name
                                                                            }
                                                                        </button>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {item?.field.type ===
                                                        'color' && (
                                                        <div className="flex flex-col gap-2">
                                                            <span className="text-sm font-medium text-grayscale-950">
                                                                {
                                                                    item.field
                                                                        .name
                                                                }
                                                            </span>
                                                            <div className="flex flex-wrap gap-2">
                                                                {item.value?.map(
                                                                    (
                                                                        option
                                                                    ) => (
                                                                        <div
                                                                            key={
                                                                                option.optionId
                                                                            }
                                                                            className="h-8 w-8 rounded-full border-2 border-white shadow-md"
                                                                            style={{
                                                                                backgroundColor:
                                                                                    option.value,
                                                                            }}
                                                                            title={
                                                                                option.name
                                                                            }
                                                                        />
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                        <hr className="border-gray-200" />
                                    </>
                                )}

                            {/* ButtonAddToCart placeholder */}
                            <div className="hidden w-full lg:flex">
                                <button className="flex h-12 w-full flex-row items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 text-sm font-semibold text-white">
                                    <svg
                                        className="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3"
                                        />
                                    </svg>
                                    افزودن به سبد خرید
                                </button>
                            </div>

                            {/* ShowProperties */}
                            {suggestedInstances?.[0]?.fieldsValue &&
                                suggestedInstances[0].fieldsValue.length >
                                    0 && (
                                    <div className="flex flex-col gap-3">
                                        <section className="flex w-full flex-row items-center justify-between">
                                            <span className="text-base font-bold text-grayscale-950">
                                                ویژگی‌ها
                                            </span>
                                        </section>

                                        <ul className="grid w-full grid-cols-2 gap-4">
                                            {suggestedInstances[0].fieldsValue
                                                .filter(
                                                    (item) =>
                                                        item?.options?.filter(
                                                            (option) =>
                                                                [
                                                                    'ندارد',
                                                                    'خیر',
                                                                ].includes(
                                                                    option?.name?.trim()
                                                                ) ||
                                                                [
                                                                    'ندارد',
                                                                    'خیر',
                                                                ].includes(
                                                                    option?.value?.trim()
                                                                )
                                                        ).length === 0
                                                )
                                                .slice(0, 4)
                                                .map(
                                                    ({
                                                        id,
                                                        field,
                                                        type,
                                                        options,
                                                    }) => (
                                                        <li
                                                            className="col-span-1 flex flex-col gap-2 rounded-lg bg-primary-50 px-4 py-2 capitalize"
                                                            key={`specification-item-${id}`}
                                                        >
                                                            <span className="text-sm font-normal text-grayscale-700 md:text-base">
                                                                {field?.name}
                                                            </span>
                                                            <span className="text-wrap text-sm font-semibold text-grayscale-950 md:text-base">
                                                                {(type ===
                                                                    'select' ||
                                                                    type ===
                                                                        'text' ||
                                                                    type ===
                                                                        'multi_select') &&
                                                                    options
                                                                        ?.map(
                                                                            (
                                                                                item
                                                                            ) =>
                                                                                item?.name ??
                                                                                item?.value
                                                                        )
                                                                        .join(
                                                                            ', '
                                                                        )}
                                                            </span>

                                                            {type === 'color' &&
                                                                options?.map(
                                                                    (item) => (
                                                                        <div
                                                                            key={
                                                                                item?.name
                                                                            }
                                                                            className="size-4 rounded-full md:size-5"
                                                                            style={{
                                                                                backgroundColor:
                                                                                    item?.value,
                                                                            }}
                                                                        />
                                                                    )
                                                                )}
                                                        </li>
                                                    )
                                                )}
                                        </ul>
                                    </div>
                                )}

                            {/* WarrantySection */}
                            <section className="flex flex-col gap-6 text-base text-grayscale-950">
                                <div className="flex items-start gap-2">
                                    <RefreshLeftSquare size="24" />
                                    قابل بازگشت و تعویض
                                </div>

                                <div className="flex items-start gap-2">
                                    <Profile2User size="24" />
                                    اعضای دارای وضعیت «پلاس» از ارسال رایگان
                                    آنلاین بهره‌مند می‌شوند.
                                </div>

                                <div className="flex items-start gap-2 font-semibold">
                                    <ShieldTick size="24" />
                                    بازگشت رایگان تا 10 روز
                                </div>
                            </section>

                            {/* DeliverySection */}
                            <section className="flex flex-col gap-3">
                                <span className="text-base font-semibold text-grayscale-700">
                                    انواع تحویل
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
                                            تحویل رایگان قاصد
                                        </span>
                                    </li>
                                </ul>
                            </section>

                            {/* ShopSection */}
                            {suggestedInstances?.[0]?.store && (
                                <section className="flex flex-col gap-3">
                                    <span className="text-base font-semibold text-grayscale-700">
                                        فروشنده
                                    </span>

                                    <div className="flex items-center gap-4">
                                        <img
                                            className="md:h-18 md:w-18 h-14 w-14"
                                            src="/images/product/seller-default.png"
                                            alt="shop"
                                            width={72}
                                            height={72}
                                        />

                                        <div className="flex flex-col gap-3">
                                            <span className="text-md font-semibold md:text-xl">
                                                {
                                                    suggestedInstances[0].store
                                                        .name
                                                }
                                            </span>
                                            <span className="text-xs font-normal text-grayscale-700 md:text-base">
                                                <span className="font-semibold text-grayscale-950">
                                                    {
                                                        suggestedInstances[0]
                                                            .store
                                                            ?.storeSalesCount
                                                    }{' '}
                                                </span>
                                                محصول فروخته شده
                                            </span>
                                        </div>
                                    </div>
                                </section>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </ContainerPrimary>
    )
}

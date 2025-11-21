'use client'

import { useEffect } from 'react'
import { useParams } from 'next/navigation'

import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { FieldsValueProduct, Product } from '@/components/product/type'
import { TFaqItem } from '@/types/product'
import DesktopScreen from './DesktopScreen'
import MobileScreen from './MobileScreen'

interface IProps {
    productSSR?: GetProductBySlugResult
}

export default function ProductPage({ productSSR }: IProps) {
    const { slug } = useParams()
    const {
        product,
        suggestedInstance,
        sellers,
        selectedInstance,
        clearSelectedOptions,
    } = useProductData()

    useEffect(() => {
        clearSelectedOptions()
    }, [slug])

    const highlights: Product['highlights'] =
        product?.highlights || productSSR?.product?.highlights || []
    const description: Product['description'] = product?.description ||
        productSSR?.product?.description || { html: '' }
    const fieldsValue: FieldsValueProduct[] =
        suggestedInstance?.fieldsValue ??
        productSSR?.suggestedProductInstances?.[0]?.fieldsValue
    const faqList: TFaqItem[] = [
        {
            id: 0,
            question:
                'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟ یا راهی برای تشخیص آن از ماژیک‌های غیرقابل شستشو وجود دارد؟ (تصاویر موجود دقیقاً مشابه به نظر می‌رسند)',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود. با این حال، باید از کاغذ دیواری، چوب ناتمام، وینیل، فرش و سایر سطوحی که قابل شستشو نیستند دور نگه داشته شود. ممنون – موریس.',
            questionDate: '18 دی 1402',
            answerDate: '20 دی 1402',
        },
        {
            id: 1,
            question:
                'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟ یا راهی برای تشخیص آن از ماژیک‌های غیرقابل شستشو وجود دارد؟ (تصاویر موجود دقیقاً مشابه به نظر می‌رسند)',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود. با این حال، باید از کاغذ دیواری، چوب ناتمام، وینیل، فرش و سایر سطوحی که قابل شستشو نیستند دور نگه داشته شود. ممنون – موریس.',
            questionDate: '12 دی 1402',
            answerDate: '15 دی 1402',
        },
        {
            id: 2,
            question:
                'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟ یا راهی برای تشخیص آن از ماژیک‌های غیرقابل شستشو وجود دارد؟ (تصاویر موجود دقیقاً مشابه به نظر می‌رسند)',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود. با این حال، باید از کاغذ دیواری، چوب ناتمام، وینیل، فرش و سایر سطوحی که قابل شستشو نیستند دور نگه داشته شود. ممنون – موریس.',
            questionDate: '12 دی 1402',
            answerDate: '15 دی 1402',
        },
        {
            id: 3,
            question:
                'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟ یا راهی برای تشخیص آن از ماژیک‌های غیرقابل شستشو وجود دارد؟ (تصاویر موجود دقیقاً مشابه به نظر می‌رسند)',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود. با این حال، باید از کاغذ دیواری، چوب ناتمام، وینیل، فرش و سایر سطوحی که قابل شستشو نیستند دور نگه داشته شود. ممنون – موریس.',
            questionDate: '12 دی 1402',
            answerDate: '15 دی 1402',
        },
    ]

    return (
        <>
            <DesktopScreen
                productSSR={productSSR}
                product={product}
                suggestedInstance={suggestedInstance}
                sellers={sellers}
                highlights={highlights}
                description={description}
                fieldsValue={fieldsValue}
                faqList={faqList}
            />

            <MobileScreen
                productSSR={productSSR}
                product={product}
                suggestedInstance={suggestedInstance}
                selectedInstance={selectedInstance}
                sellers={sellers}
                highlights={highlights}
                description={description}
                fieldsValue={fieldsValue}
                faqList={faqList}
            />
        </>
    )
}

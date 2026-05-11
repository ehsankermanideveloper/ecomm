import type { Locale } from '@/i18n/routing'
import { getLocale } from 'next-intl/server'
import getWidgetsDataFromMarket, {
    type WidgetsDataType,
} from '@/queries/widgets/getWidgetsData'

export * from '@/queries/widgets/getWidgetsData'

/** همان دادهٔ ویجت‌های صفحهٔ اصلی؛ برای کدهایی که `locale` را خودکار می‌خواهند. */
export default async function getWidgetsData(): Promise<WidgetsDataType> {
    const locale = (await getLocale()) as Locale
    return getWidgetsDataFromMarket({ locale })
}

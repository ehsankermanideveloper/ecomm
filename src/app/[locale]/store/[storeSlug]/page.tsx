import { Locale } from '@/i18n/routing'
import { getTranslations } from 'next-intl/server'
import { storeAbout, storeProducts, storeRating, storeReviews } from '../_api'
import AboutPage from '../_components/aboutPage'
import StorePage from '../_components/storePage'
import StoreShopTabs from '../_components/StoreShopTabs'

interface IShopPage {
    params: { locale: Locale; storeSlug: string }
    searchParams: { tab?: string; sort?: string }
}

export default async function ShopPage({ params, searchParams }: IShopPage) {
    const { storeSlug, locale } = params
    const t = await getTranslations()
    const activeTab = searchParams.tab === 'about' ? 'about' : 'store'
    const sort = searchParams.sort

    const { result: about } = await storeAbout({ locale, storeSlug })

    const [products, rating, reviews] = await Promise.all([
        storeProducts({ storeId: about?.id, locale }),
        storeRating({ locale, storeSlug }),
        storeReviews({ locale, storeSlug, sort }),
    ])

    return (
        <StoreShopTabs
            storeSlug={storeSlug}
            storeLabel={t('store')}
            aboutLabel={t('about-store')}
            activeTab={activeTab}
        >
            <AboutPage
                locale={locale}
                data={about}
                storeSlug={storeSlug}
                initialRating={rating}
                initialReviews={reviews}
                activeTab={activeTab}
                sort={sort}
            />
            <StorePage
                products={products}
                storeId={about?.id}
                activeTab={activeTab}
            />
        </StoreShopTabs>
    )
}

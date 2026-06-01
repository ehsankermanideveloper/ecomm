import { Separator } from '@/components/ui/separator'
import { Response } from '@/queries/types'
import {
    IReviews,
    IRating,
    IStoreAbout,
    storeRating,
    storeReviews,
} from '../../_api'
import AboutHeader from './Header'
import Comments from './Comments'
import StoreRatings from '../storeRatings'
import { StoreShopTab } from '../StoreShopTabs'
import { cn } from '@/lib/utils'
import { Locale } from '@/i18n/routing';

interface IAboutPage {
    data?: IStoreAbout
    storeSlug?: string
    initialRating?: Response<IRating>
    initialReviews?: Response<IReviews[]>
    activeTab?: StoreShopTab
    sort?: string
    locale:Locale
}

export default async function AboutPage({
    data,
    storeSlug,
    initialRating,
    initialReviews,
    activeTab,
    sort,
    locale
}: IAboutPage) {
    const [rating, reviews] = await Promise.all([
        initialRating ??
            (storeSlug ? storeRating({ storeSlug, locale }) : Promise.resolve(undefined)),
        initialReviews ??
            (storeSlug
                ? storeReviews({ storeSlug, sort, locale })
                : Promise.resolve(undefined)),
    ])

    return (
        <div className={cn('space-y-6', activeTab !== 'about' && 'hidden')}>
            <AboutHeader data={data} />

            <StoreRatings storeSlug={storeSlug} initialData={rating} />

            <Separator />

            <Comments reviews={reviews} />
        </div>
    )
}

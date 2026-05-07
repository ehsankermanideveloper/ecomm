import { Separator } from '@/components/ui/separator'
import { IStoreAbout, storeReviews } from '../../_api'
import Comments from '../../_components/aboutPage/Comments'
import AboutHeader from '../../_components/aboutPage/Header'
import StoreRatings from '../storeRatings'

interface IAboutPage {
    data?: IStoreAbout
    storeSlug?: string
}

export default async function AboutPage({ data, storeSlug }: IAboutPage) {
    const { result: reviews, pagination } = await storeReviews(storeSlug)

    return (
        <div className="space-y-6">
            <AboutHeader data={data} />

            <StoreRatings storeSlug={storeSlug} />

            <Separator />

            <Comments data={reviews} total={pagination?.total ?? 0} />
        </div>
    )
}

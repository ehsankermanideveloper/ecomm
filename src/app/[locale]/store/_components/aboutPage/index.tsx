import { Separator } from '@/components/ui/separator'
import dynamic from 'next/dynamic'
import { IStoreAbout } from '../../_api'
import AboutHeader from '../../_components/aboutPage/Header'
import StoreRatings from '../storeRatings'
const Comments = dynamic(() => import('../../_components/aboutPage/Comments'), {
    ssr: false,
})

interface IAboutPage {
    data?: IStoreAbout
    storeSlug?: string
}

export default function AboutPage({ data, storeSlug }: IAboutPage) {
    return (
        <div className="space-y-6">
            <AboutHeader data={data} />

            <StoreRatings storeSlug={storeSlug} />

            <Separator />

            <Comments storeSlug={storeSlug} />
        </div>
    )
}

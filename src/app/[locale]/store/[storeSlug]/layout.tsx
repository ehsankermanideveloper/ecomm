import { Children } from '@/_types'
import Breadcrumb from '@/components/breadcrumb'
import ContainerPrimary from '@/components/containers/primary'
import { getTranslations } from 'next-intl/server'
import { storeAbout } from '../_api'
import Header from '../_components/Header'
import Tabs from '../_components/Tabs'

const baseUrl = 'https://4sough.com'

interface IShopLayout extends Children {
    params: { storeSlug?: string }
}

export default async function ShopLayout({ children, params }: IShopLayout) {
    const { storeSlug } = params
    const t = await getTranslations()

    const { result: about } = await storeAbout(storeSlug)

    return (
        <ContainerPrimary className="space-y-4 py-8 lg:space-y-8">
            <Breadcrumb
                data={[
                    { title: t('seller'), url: baseUrl + '/sellers' },
                    { title: about?.name ?? '', url: '' },
                ]}
            />
            <Header data={about} />
            <Tabs />
            {children}
        </ContainerPrimary>
    )
}

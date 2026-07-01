import ContainerPrimary from '@/components/containers/primary'
import { Locale } from '@/i18n/routing'
import DeleteAccount from './_component/DeleteAccount'
import ModifyProfile from './_component/ModifyProfile'
import ProfileView from './_component/ProfileView'
import ScrollSpyTOC from './_component/ScrollSpyTOC'
import Breadcrumb from '@/components/breadcrumb'
import SearchInput from '@/components/form/SearchInput/SearchInput'
import { getTranslations } from 'next-intl/server'
import Divider from './_component/Divider'
import { routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'

export async function generateMetadata({
    params: { locale },
}: {
    params: { locale: string }
}) {
    const t = await getTranslations({ locale })
    const isDefaultLocale = locale === routing.defaultLocale
    const canonical = isDefaultLocale
        ? '/faq/account-settings-verification'
        : `/${locale}/faq/account-settings-verification`

    return {
        title: t('page-title-faq-account-verification'),
        alternates: {
            canonical,
            languages: altLang('/faq/account-settings-verification'),
        },
    }
}

export default async function Page({
    params: { locale },
}: {
    params: { locale: Locale }
}) {
    const t = await getTranslations()

    const sections = [
        { id: 'ProfileView', label: t('View-Your-Profile') },
        { id: 'ModifyProfile', label: t('Modify/Update-your-Profile') },
        { id: 'DeleteAccount', label: t('Delete-Your-Account') },
    ]

    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    { name: t('home-title'), path: '/' },
                    { name: t('help-&-support'), path: '/faq' },
                ]}
            />
            <OrganizationJsonLd />
            <ContainerPrimary className="relative my-4 grid grid-cols-12 gap-8">
                <Breadcrumb
                    className="col-span-12 hidden lg:flex"
                    data={[
                        { title: t('help-&-support'), href: '/faq' },
                        {
                            title: t('AccountSetting&Verification'),
                            //@ts-ignore
                            href: '/accountSetting&Verification',
                        },
                    ]}
                />
                <section className="col-span-12 flex flex-col justify-start gap-2 lg:col-span-8">
                    <h1 className="text-xl font-bold text-grayscale-950 lg:text-3xl">
                        {t('AccountSetting&Verification')}
                    </h1>
                    <p className="text-sm font-medium text-grayscale-700 lg:text-base">
                        {t(
                            'Manage-your-profile-update-documents-and-secure-your-account'
                        )}
                    </p>
                </section>
                <SearchInput className="col-span-4 hidden lg:flex" />
                <aside className="sticky top-24 col-span-12 h-min rounded-md bg-grayscale-50 p-0 text-xs font-semibold text-grayscale-950 lg:top-3 lg:col-span-3 lg:p-4 lg:text-lg">
                    <h2 className="hidden text-xl font-bold lg:flex">
                        {t('Table-of-Contents')}
                    </h2>
                    <ScrollSpyTOC sections={sections} className="w-full" />
                </aside>

                <section
                    id="content-root"
                    className="col-span-12 flex flex-col justify-start gap-8 lg:col-span-9"
                >
                    <ProfileView id="ProfileView" locale={locale} />
                    <Divider />
                    <ModifyProfile id="ModifyProfile" locale={locale} />
                    <Divider />
                    <DeleteAccount id="DeleteAccount" locale={locale} />
                </section>
            </ContainerPrimary>
        </>
    )
}

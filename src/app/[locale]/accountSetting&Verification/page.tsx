import ContainerPrimary from '@/components/containers/primary'
import { Locale } from '@/i18n/routing'
import DeleteAccount from './_component/DeleteAccount'
import ModifyProfile from './_component/ModifyProfile'
import ProfileView from './_component/ProfileView'
import ScrollSpyTOC from './_component/ScrollSpyTOC'
import Breadcrumb from '@/components/breadcrumb'
import SearchInput from '@/components/form/SearchInput/SearchInput'

export default function Page({
    params: { locale },
}: {
    params: { locale: Locale }
}) {
    const sections = [
        { id: 'ProfileView', label: 'View Your Profile' },
        { id: 'ModifyProfile', label: 'Modify/Update your Profile' },
        { id: 'DeleteAccount', label: 'Delete Your Account' },
    ]

    return (
        <ContainerPrimary className="relative my-4 grid grid-cols-12 gap-8">
            <Breadcrumb
                className="col-span-12 hidden lg:flex"
                data={[
                    { title: 'Help & Support', url: '' },
                    { title: 'Account Settings & Verification', url: '' },
                ]}
            />
            <section className="col-span-12 flex flex-col justify-start gap-2 lg:col-span-8">
                <h1 className="text-xl font-bold text-grayscale-950 lg:text-3xl">
                    Account Settings & Verification
                </h1>
                <p className="text-sm font-medium text-grayscale-700 lg:text-base">
                    Manage your profile, update documents, and secure your
                    account
                </p>
            </section>
            <SearchInput className="col-span-4" />
            <aside className="sticky top-20 col-span-12 h-min rounded-md bg-grayscale-50 p-0 text-xs font-semibold text-grayscale-950 lg:top-3 lg:col-span-3 lg:p-4 lg:text-lg">
                <h2 className="hidden text-xl font-bold lg:flex">
                    Table of Contents
                </h2>
                <ScrollSpyTOC sections={sections} />
            </aside>

            <main
                id="content-root"
                className="col-span-12 flex flex-col justify-start gap-8 lg:col-span-9"
            >
                <ProfileView id="ProfileView" locale={locale} />
                <ModifyProfile id="ModifyProfile" locale={locale} />
                <DeleteAccount id="DeleteAccount" locale={locale} />
            </main>
        </ContainerPrimary>
    )
}

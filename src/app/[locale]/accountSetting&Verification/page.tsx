import Markdown from '@/components/Markdown/Markdown'
import React from 'react'
import ProfileView from './_component/ProfileView'
import { Locale } from '@/i18n/routing'
import ModifyProfile from './_component/ModifyProfile'
import DeleteAccount from './_component/DeleteAccount'
import ContainerPrimary from '@/components/containers/primary'

export default function Page({
    params: { locale },
}: {
    params: { locale: Locale }
}) {
    return (
        <ContainerPrimary className="grid grid-cols-12 gap-8 my-4">
            <div className="col-span-4"></div>
            <div className="col-span-8">
                <ProfileView locale={locale} />
                <ModifyProfile locale={locale} />
                <DeleteAccount locale={locale} />
            </div>
        </ContainerPrimary>
    )
}

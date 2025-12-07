'use server'
import { getTranslations } from 'next-intl/server'
import ExpandableContentClient from './ExpandableContentClient'

type Props = {
    html: string
}

export default async function ExpandableContent({ html }: Props) {
    if (!html) return null

    const t = await getTranslations()

    return (
        <ExpandableContentClient
            html={html}
            showMoreLabel={t('showMore')}
            showLessLabel={t('showLess')}
        />
    )
}

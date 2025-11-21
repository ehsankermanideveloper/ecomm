'use client'
import dynamic from 'next/dynamic'

export default async function ReviewsPage({
    params,
}: {
    params: { slug: string }
}) {
    const { slug } = params

    const ReviewPageComponent = dynamic(() => import('./ReviewPageComponent'))
    return <ReviewPageComponent slug={slug} />
}

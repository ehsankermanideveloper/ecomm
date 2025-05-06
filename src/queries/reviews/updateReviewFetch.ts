import React from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

type Props = {
    reviewId: string
    title?: string
    content?: string
    rating?: number
    positivePoints?: string[]
    negativePoints?: string[]
    tags?: string[]
    isAnonymous?: boolean
}

export default async function updateReviewFetch({
    reviewId,
    title,
    content,
    rating,
    positivePoints,
    negativePoints,
    tags,
    isAnonymous,
}: Props): Promise<Response<null>> {
    return await fetchWithAuth(`/v1/reviews/${reviewId}`, {
        method: 'PUT',
        body: JSON.stringify({
            title,
            content,
            rating,
            positivePoints,
            negativePoints,
            tags,
            isAnonymous,
        }),
        headers: {
            'Content-Type': 'application/json',
        },
    }).then((r) => r.json())
}

'use client'
import { Children } from '@/_types'
import { ButtonHTMLAttributes } from 'react'

type Props = {
    activeModal: string
    query?: string
} & Children &
    ButtonHTMLAttributes<HTMLButtonElement>

export default function ButtonModal({ activeModal, query, ...rest }: Props) {
    const addHashToUrl = (hash: string) => {
        if (typeof window !== 'undefined') {
            window.history.pushState(null, '', `${query ?? ''}#${hash}`)
        }
    }

    return (
        <button
            type="button"
            onClick={(e) => {
                addHashToUrl(activeModal)
            }}
            {...rest}
        />
    )
}

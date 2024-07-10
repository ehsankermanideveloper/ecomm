'use client'
import { Children } from '@/_types'
import { ButtonHTMLAttributes } from 'react'

type Props = {
    activeModal: string
} & Children &
    ButtonHTMLAttributes<HTMLButtonElement>

export default function ButtonModal({ activeModal, ...rest }: Props) {
    const addHashToUrl = (hash: string) => {
        if (typeof window !== 'undefined') {
            window.history.pushState(null, '', `#${hash}`)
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

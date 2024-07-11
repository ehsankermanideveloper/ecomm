import React from 'react'
import ButtonBack from '../button__back'
import Favorite from '../favorite'

export default function HeaderProductMobile() {
    return (
        <header className="flex items-center px-4">
            <ButtonBack />

            <Favorite className="static ms-auto w-12" />
        </header>
    )
}

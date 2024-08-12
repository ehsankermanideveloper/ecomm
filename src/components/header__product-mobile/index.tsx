import { More } from 'iconsax-react'
import ButtonBack from '../button__back'
import Favorite from '../button__favorite'
import ShoppingCartIcon from '../ShoppingCartIcon.tsx'

export default function HeaderProductMobile() {
    return (
        <header className="flex items-center px-4 py-3">
            <ButtonBack route="/" />

            <Favorite
                place="card"
                className="static ms-auto w-12 text-[#797979]"
            />

            <button
                className="relative ms-4 flex aspect-square w-12 items-center justify-center overflow-hidden rounded-full bg-white"
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
            >
                <ShoppingCartIcon className="text-[#797979]" />
            </button>

            <button
                className="relative ms-4 flex aspect-square w-12 rotate-90 items-center justify-center overflow-hidden rounded-full bg-white"
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
            >
                <More variant="Outline" size={24} />
            </button>
        </header>
    )
}

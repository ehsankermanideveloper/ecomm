import Link from 'next/link'
import type { FC } from 'react'

interface indexProps {}
const data = [
    { name: 'Best Selling', id: 'Best-Selling', url: '#' },
    { name: 'Fashion', id: 'Fashion', url: '#' },
    { name: 'Baby', id: 'Baby', url: '#' },
    { name: 'Technology', id: 'Technology', url: '#' },
    { name: 'Decors', id: 'Decors', url: '#' },
]

const MobileMenu: FC<indexProps> = ({}) => {
    return (
        <ul className="flex h-12 w-full flex-row items-center justify-start gap-4 overflow-auto bg-[#f0f7fe] px-4 text-sm font-normal text-[#070707]">
            <Link href={'#'}>
                <li className="font-bold">Services</li>
            </Link>
            <div className="h-4 w-[2px] bg-[#070707]" />
            {data.map((item) => (
                <Link key={item.id} href={item?.url}>
                    <li className="w-max">{item?.name}</li>
                </Link>
            ))}
        </ul>
    )
}
export default MobileMenu

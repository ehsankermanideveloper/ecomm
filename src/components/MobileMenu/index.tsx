import { Link } from '@/navigation'
import type { FC } from 'react'

interface indexProps {}
const data = [
    { name: 'Best Selling', id: 'Best-Selling', url: '/category/cat-1' },
    { name: 'Fashion', id: 'Fashion', url: '/category/cat-1' },
    { name: 'Baby', id: 'Baby', url: '/category/cat-1' },
    { name: 'Technology', id: 'Technology', url: '/category/cat-1' },
    { name: 'Decors', id: 'Decors', url: '/category/cat-1' },
]

const MobileMenu: FC<indexProps> = ({}) => {
    return (
        <ul className="scroll-0 flex h-12 w-full flex-row items-center justify-start gap-4 overflow-auto bg-primary-50 px-4 text-sm font-normal text-base-black">
            <Link href={'#'}>
                <li className="font-bold">Services</li>
            </Link>
            <div className="h-4 w-[0.125rem] bg-[#070707]" />
            {data.map((item) => (
                <Link key={item.id} href={item?.url}>
                    <li className="w-max">{item?.name}</li>
                </Link>
            ))}
        </ul>
    )
}
export default MobileMenu

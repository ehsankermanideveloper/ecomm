import type { FC } from 'react'
import Cart, { CartProps } from './cart'

export const data1 = [
    {
        image: '/images/category/caps1.png',
        title: 'Congrats, grads!',
        description: 'Wow them with tech gifts for their next chapter.',
        url: '#',
    },
    {
        image: '/images/category/caps2.png',
        title: 'Personalized grad gifts',
        description: 'Keep all the memories of their big milestone.',
        url: '#',
    },
]
export const data2 = [
    {
        image: '/images/category/explore1.png',
        title: 'Smart Home Essentials',
        description: 'Get Connected from anywhere.',
        url: '#',
    },
    {
        image: '/images/category/explore2.png',
        title: 'Preview TVs in your home',
        description: 'No need to imagine it - see it with AR.',
        url: '#',
    },
]

interface indexProps {
    data: CartProps[]
    title: string
}

const index: FC<indexProps> = ({ data, title }) => {
    return (
        <div className="flex flex-col justify-start gap-8">
            <span className="hidden text-start text-[2rem] font-bold text-[#000] lg:flex">
                {title}
            </span>
            <div className="flex flex-col gap-5 p-0 lg:flex-row lg:px-4">
                {data.map((item) => (
                    <Cart {...item} key={item.url} />
                ))}
            </div>
        </div>
    )
}
export default index

import {
    Home,
    Personalcard,
    TaskSquare,
    Heart,
    Message2,
    Location,
    Gift,
    Notification,
    CardPos,
    Bag2,
} from 'iconsax-react'
import { Menu } from './type'

export const menuData = [
    {
        icon: <Home size="1.5rem" variant="Outline" />,
        name: 'Dashboard',
        link: '/dashboard',
    },
    {
        icon: <Personalcard size="1.5rem" variant="Outline" />,
        name: 'Profile management',
        link: '/dashboard/profile',
    },
    {
        icon: <Bag2 size="1.5rem" variant="Outline" />,
        name: 'Order & Return',
        link: '/dashboard/order/current',
    },
    {
        icon: <Heart size="1.5rem" variant="Outline" />,
        name: 'My List',
        link: '/dashboard/myList',
    },
    {
        icon: <Message2 size="1.5rem" variant="Outline" />,
        name: 'Write & Reviews',
        link: '/dashboard/reviews',
    },
    {
        icon: <Notification size="1.5rem" variant="Outline" />,
        name: 'Support & Messages',
        link: '/dashboard/notifications',
    },
    {
        icon: <TaskSquare size="1.5rem" variant="Outline" />,
        name: 'Tickets',
        link: '/dashboard/tickets',
    },
    {
        icon: <Heart size="1.5rem" variant="Outline" />,
        name: 'My List',
        link: '/dashboard/myList',
    },
    {
        icon: <Location size="1.5rem" variant="Outline" />,
        name: 'Addresses',
        link: '/dashboard/addresses',
    },
    // {
    //     icon: <Message2 size="1.5rem" variant="Outline" />,
    //     name: 'Write & Reviews',
    //     link: '/dashboard/reviews',
    // },
    // {
    //     icon: <Location size="1.5rem" variant="Outline" />,
    //     name: 'Addresses',
    //     link: '/dashboard/addresses',
    // },
    // {
    //     icon: <Gift size="1.5rem" variant="Outline" />,
    //     name: 'Gift Cards',
    //     link: '/dashboard/gift',
    // },
    // {
    //     icon: <Notification size="1.5rem" variant="Outline" />,
    //     name: 'Support & Message',
    //     link: '/dashboard/support',
    // },
    // {
    //     icon: <CardPos size="1.5rem" variant="Outline" />,
    //     name: 'Payment Methods',
    //     link: '/dashboard/payment',
    // },
] satisfies Menu[]

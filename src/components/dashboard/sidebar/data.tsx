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
} from 'iconsax-react'
import { Menu } from './type'

export const menuData = [
    {
        icon: <Home size={24} variant="Outline" />,
        name: 'Dashboard',
        link: '/dashboard',
    },
    {
        icon: <Personalcard size={24} variant="Outline" />,
        name: 'Profile management',
        link: '/dashboard/profile',
    },
    {
        icon: <TaskSquare size={24} variant="Outline" />,
        name: 'Order & Return',
        link: '/dashboard/order/current',
    },
    {
        icon: <Heart size={24} variant="Outline" />,
        name: 'My Lists',
        link: '/dashboard/lists',
    },
    {
        icon: <Message2 size={24} variant="Outline" />,
        name: 'Write & Reviews',
        link: '/dashboard/reviews',
    },
    {
        icon: <Location size={24} variant="Outline" />,
        name: 'Addresses',
        link: '/dashboard/addresses',
    },
    {
        icon: <Gift size={24} variant="Outline" />,
        name: 'Gift Cards',
        link: '/dashboard/gift',
    },
    {
        icon: <Notification size={24} variant="Outline" />,
        name: 'Support & Message',
        link: '/dashboard/support',
    },
    {
        icon: <CardPos size={24} variant="Outline" />,
        name: 'Payment Methods',
        link: '/dashboard/payment',
    },
] satisfies Menu[]

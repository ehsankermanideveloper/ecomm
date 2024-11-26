import {
    Bag2,
    Heart,
    Home,
    Location,
    Message2,
    Notification,
    Personalcard,
    TaskSquare,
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
        icon: <Location size="1.5rem" variant="Outline" />,
        name: 'Addresses',
        link: '/dashboard/addresses',
    },
] satisfies Menu[]

export const menuData_ps = [
    {
        icon: <Home size="1.5rem" variant="Outline" />,
        name: 'ډشبورډ',
        link: '/dashboard',
    },
    {
        icon: <Personalcard size="1.5rem" variant="Outline" />,
        name: 'د پروفایل مدیریت',
        link: '/dashboard/profile',
    },
    {
        icon: <Bag2 size="1.5rem" variant="Outline" />,
        name: 'امر وکړئ او بیرته راشئ',
        link: '/dashboard/order/current',
    },
    {
        icon: <Heart size="1.5rem" variant="Outline" />,
        name: 'زما لیست',
        link: '/dashboard/myList',
    },
    {
        icon: <Message2 size="1.5rem" variant="Outline" />,
        name: 'ولیکئ او بیاکتنې وکړئ',
        link: '/dashboard/reviews',
    },
    {
        icon: <Notification size="1.5rem" variant="Outline" />,
        name: 'ملاتړ او پیغامونه',
        link: '/dashboard/notifications',
    },
    {
        icon: <TaskSquare size="1.5rem" variant="Outline" />,
        name: 'ټکټونه',
        link: '/dashboard/tickets',
    },
    {
        icon: <Location size="1.5rem" variant="Outline" />,
        name: 'ادرسونه',
        link: '/dashboard/addresses',
    },
] satisfies Menu[]
export const menuData_fa = [
    {
        icon: <Home size="1.5rem" variant="Outline" />,
        name: 'داشبورد',
        link: '/dashboard',
    },
    {
        icon: <Personalcard size="1.5rem" variant="Outline" />,
        name: 'مدیریت پروفایل',
        link: '/dashboard/profile',
    },
    {
        icon: <Bag2 size="1.5rem" variant="Outline" />,
        name: 'سفارش و بازگشت',
        link: '/dashboard/order/current',
    },
    {
        icon: <Heart size="1.5rem" variant="Outline" />,
        name: 'فهرست من',
        link: '/dashboard/myList',
    },
    {
        icon: <Message2 size="1.5rem" variant="Outline" />,
        name: 'نوشتن و نظرات',
        link: '/dashboard/reviews',
    },
    {
        icon: <Notification size="1.5rem" variant="Outline" />,
        name: 'پشتیبانی و پیام ها',
        link: '/dashboard/notifications',
    },
    {
        icon: <TaskSquare size="1.5rem" variant="Outline" />,
        name: 'تیکت‌ها',
        link: '/dashboard/tickets',
    },
    {
        icon: <Location size="1.5rem" variant="Outline" />,
        name: 'آدرس‌ها',
        link: '/dashboard/addresses',
    },
] satisfies Menu[]

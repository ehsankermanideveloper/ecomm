import {
    Bag2,
    Heart,
    Home,
    Location,
    Message,
    Message2,
    Messages2,
    Notification,
    Personalcard,
    Star1,
    TaskSquare,
} from 'iconsax-react'
import { Menu } from './type'

export const menuData = [
    {
        icon: <Home size="1.5rem" variant="Outline" />,
        name: 'Dashboard',
        link: '/dashboard/overview',
    },
    {
        icon: <Personalcard size="1.5rem" variant="Outline" />,
        name: 'Profile management',
        link: '/dashboard/profile',
    },
    {
        icon: <Bag2 size="1.5rem" variant="Outline" />,
        name: 'Order & Return',
        link: '/dashboard/order',
    },
    {
        icon: <Heart size="1.5rem" variant="Outline" />,
        name: 'My List',
        link: '/dashboard/myList',
    },
    {
        icon: <Star1 size="1.5rem" variant="Outline" />,
        name: 'Reviews & Ratings',
        link: '/dashboard/reviews-ratings',
    },
    // {
    //     icon: <Message2 size="1.5rem" variant="Outline" />,
    //     name: 'Write Reviews',
    //     link: '/dashboard/reviews',
    // },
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
        link: '/dashboard/overview',
    },
    {
        icon: <Personalcard size="1.5rem" variant="Outline" />,
        name: 'د پروفایل مدیریت',
        link: '/dashboard/profile',
    },
    {
        icon: <Bag2 size="1.5rem" variant="Outline" />,
        name: 'امر وکړئ او بیرته راشئ',
        link: '/dashboard/order',
    },
    {
        icon: <Heart size="1.5rem" variant="Outline" />,
        name: 'زما لیست',
        link: '/dashboard/myList',
    },
    {
        icon: <Star1 size="1.5rem" variant="Outline" />,
        name: 'کتنې او څانګې',
        link: '/dashboard/reviews-ratings',
    },
    // {
    //     icon: <Message2 size="1.5rem" variant="Outline" />,
    //     name: 'تبصرې ولیکئ',
    //     link: '/dashboard/reviews',
    // },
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
        link: '/dashboard/overview',
    },
    {
        icon: <Personalcard size="1.5rem" variant="Outline" />,
        name: 'مدیریت پروفایل',
        link: '/dashboard/profile',
    },
    {
        icon: <Bag2 size="1.5rem" variant="Outline" />,
        name: 'سفارش و بازگشت',
        link: '/dashboard/order',
    },
    {
        icon: <Heart size="1.5rem" variant="Outline" />,
        name: 'لیست علاقه مندی ها',
        link: '/dashboard/myList',
    },
    {
        icon: <Messages2 size="1.5rem" variant="Outline" />,
        name: 'دیدگاه ها و امتیازها',
        link: '/dashboard/reviews-ratings',
    },
    // {
    //     icon: <Message2 size="1.5rem" variant="Outline" />,
    //     name: 'نوشتن نظرات',
    //     link: '/dashboard/reviews',
    // },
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

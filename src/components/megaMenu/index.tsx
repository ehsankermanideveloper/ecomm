'use client'

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { cn } from '@/lib/utils'
import { HambergerMenu } from 'iconsax-react'
import { Link } from '@/navigation'
import * as React from 'react'
import SelectLanguage from '../selectLanguage'
import ShowCategory from './ShowCategory'
import ShowLocation from './ShowLocation'
import useMegaCategories from '@/queries/categories/useMegaCategories'
import ContainerPrimary from '../containers/primary'
import useMenuCategories from '@/queries/categories/useMenuCategories'

// Types
interface Category {
    id: string
    name: string
    url: string
    children: Category[]
}

// Static data
const homeGardenTools = [
    {
        id: 'home-garden-tools',
        name: 'Home, Garden & Tools',
        url: '',
        children: [
            {
                id: 'shop-all-home',
                name: 'Shop All Home',
                url: '',
                children: [],
            },
            {
                id: 'shop-all-home-improvement',
                name: 'Shop All Home Improvement',
                url: '',
                children: [],
            },
            {
                id: 'shop-all-patio-garden',
                name: 'Shop All Patio & Garden',
                url: '',
                children: [],
            },
        ],
    },
    {
        id: 'deals',
        name: 'Deals',
        url: '',
        children: [
            { id: 'home-deals', name: 'Home Deals', url: '', children: [] },
            {
                id: 'home-improvement-deals',
                name: 'Home Improvement Deals',
                url: '',
                children: [],
            },
            {
                id: 'patio-garden-deals',
                name: 'Patio & Garden Deals',
                url: '',
                children: [],
            },
        ],
    },
    {
        id: 'featured',
        name: 'Featured',
        url: '',
        children: [
            {
                id: 'emergency-prep',
                name: 'Emergency Prep',
                url: '',
                children: [],
            },
            {
                id: 'home-improvement-services',
                name: 'Home Improvement Services',
                url: '',
                children: [],
            },
            {
                id: 'home-new-trending',
                name: 'Home New & Trending',
                url: '',
                children: [],
            },
            {
                id: 'moving-center',
                name: 'Moving Center',
                url: '',
                children: [],
            },
            { id: 'registry', name: 'Registry', url: '', children: [] },
            { id: 'shop-by-room', name: 'Shop By Room', url: '', children: [] },
            {
                id: 'shop-by-style',
                name: 'Shop By Style',
                url: '',
                children: [],
            },
            {
                id: 'summer-outdoor-refresh',
                name: 'Summer Outdoor Refresh',
                url: '',
                children: [],
            },
            { id: 'summer-style', name: 'Summer Style', url: '', children: [] },
            {
                id: 'fathers-day-diy-gifts',
                name: 'Father’s Day DIY Gifts',
                url: '',
                children: [],
            },
        ],
    },
    {
        id: 'bath',
        name: 'Bath',
        url: '',
        children: [
            { id: 'shop-all-bath', name: 'Shop All', url: '', children: [] },
            {
                id: 'bathroom-accessories',
                name: 'Bathroom Accessories',
                url: '',
                children: [],
            },
            {
                id: 'bathroom-rugs-bath-mats',
                name: 'Bathroom Rugs & Bath Mats',
                url: '',
                children: [],
            },
            {
                id: 'shower-curtains-accessories',
                name: 'Shower Curtains & Accessories',
                url: '',
                children: [],
            },
            { id: 'shower-heads', name: 'Shower Heads', url: '', children: [] },
            {
                id: 'toilets-bidets',
                name: 'Toilets & Bidets',
                url: '',
                children: [],
            },
            {
                id: 'towels-washcloths',
                name: 'Towels & Washcloths',
                url: '',
                children: [],
            },
        ],
    },
    {
        id: 'bedding',
        name: 'Bedding',
        url: '',
        children: [
            { id: 'shop-all-bedding', name: 'Shop All', url: '', children: [] },
            { id: 'bed-pillows', name: 'Bed Pillows', url: '', children: [] },
            { id: 'bed-sheets', name: 'Bed Sheets', url: '', children: [] },
            { id: 'bedding-sets', name: 'Bedding Sets', url: '', children: [] },
            {
                id: 'blankets-throws',
                name: 'Blankets & Throws',
                url: '',
                children: [],
            },
            { id: 'comforters', name: 'Comforters', url: '', children: [] },
            {
                id: 'mattress-pads-toppers',
                name: 'Mattress Pads & Toppers',
                url: '',
                children: [],
            },
        ],
    },
    {
        id: 'furniture',
        name: 'Furniture',
        url: '',
        children: [
            {
                id: 'shop-all-furniture',
                name: 'Shop All',
                url: '',
                children: [],
            },
            {
                id: 'bedroom-furniture',
                name: 'Bedroom Furniture',
                url: '',
                children: [],
            },
            { id: 'kids-rooms', name: 'Kids’ Rooms', url: '', children: [] },
        ],
    },
    {
        id: 'home-improvement',
        name: 'Home Improvement',
        url: '',
        children: [
            {
                id: 'bathroom-renovation',
                name: 'Bathroom Renovation',
                url: '',
                children: [],
            },
            {
                id: 'building-materials',
                name: 'Building Materials',
                url: '',
                children: [],
            },
            { id: 'electrical', name: 'Electrical', url: '', children: [] },
            { id: 'flooring', name: 'Flooring', url: '', children: [] },
            { id: 'hardware', name: 'Hardware', url: '', children: [] },
            {
                id: 'kitchen-renovation',
                name: 'Kitchen Renovation',
                url: '',
                children: [],
            },
            { id: 'paint', name: 'Paint', url: '', children: [] },
            { id: 'tools', name: 'Tools', url: '', children: [] },
            {
                id: 'wall-coverings',
                name: 'Wall Coverings',
                url: '',
                children: [],
            },
        ],
    },
    {
        id: 'kitchen-dining',
        name: 'Kitchen & Dining',
        url: '',
        children: [
            {
                id: 'dining-entertaining',
                name: 'Dining & Entertaining',
                url: '',
                children: [],
            },
            {
                id: 'kitchen-tools-gadgets',
                name: 'Kitchen Tools & Gadgets',
                url: '',
                children: [],
            },
            { id: 'pots-pans', name: 'Pots & Pans', url: '', children: [] },
        ],
    },
    {
        id: 'luggage-travel',
        name: 'Luggage & Travel',
        url: '',
        children: [
            {
                id: 'shop-all-luggage-travel',
                name: 'Shop All',
                url: '',
                children: [],
            },
        ],
    },
    {
        id: 'patio-garden',
        name: 'Patio & Garden',
        url: '',
        children: [
            {
                id: 'garden-center',
                name: 'Garden Center',
                url: '',
                children: [],
            },
            {
                id: 'grills-outdoor',
                name: 'Grills & Outdoor',
                url: '',
                children: [],
            },
        ],
    },
    {
        id: 'storage-organization',
        name: 'Storage & Organization',
        url: '',
        children: [
            { id: 'shop-all-storage', name: 'Shop All', url: '', children: [] },
            {
                id: 'closet-organization',
                name: 'Closet Organization',
                url: '',
                children: [],
            },
            {
                id: 'food-kitchen-storage',
                name: 'Food & Kitchen Storage',
                url: '',
                children: [],
            },
            {
                id: 'garage-storage',
                name: 'Garage Storage',
                url: '',
                children: [],
            },
            {
                id: 'laundry-storage',
                name: 'Laundry Storage',
                url: '',
                children: [],
            },
            {
                id: 'office-storage',
                name: 'Office Storage',
                url: '',
                children: [],
            },
            { id: 'shelving', name: 'Shelving', url: '', children: [] },
            {
                id: 'storage-containers',
                name: 'Storage Containers',
                url: '',
                children: [],
            },
        ],
    },
]

const data = {
    name: 'All Categories',
    id: 'All-Categories',
    url: '',
    children: [
        { name: 'Deals', id: 'all-deals', url: '', children: [] },
        { name: 'Father’s Day', id: 'fathers-day', url: '', children: [] },
        { name: 'Graduation', id: 'graduation', url: '', children: [] },
        { name: 'Summer Shop', id: 'summer-shop', url: '', children: [] },
        { name: 'Grocery', id: 'grocery', url: '', children: [] },
        {
            name: 'Home, Garden & Tools',
            id: 'home-garden-tools',
            url: '',
            children: homeGardenTools,
        },
        {
            name: 'Clothing, Shoes & Accessories',
            id: 'clothing-shoes-accessories',
            url: '',
            children: [],
        },
        {
            name: 'Baby, Kids & Toys',
            id: 'baby-kids-toys',
            url: '',
            children: [],
        },
        {
            name: 'Electronics & Video Games',
            id: 'electronics-video-games',
            url: '',
            children: [],
        },
        {
            name: 'Pharmacy, Health & Wellness',
            id: 'pharmacy-health-wellness',
            url: '',
            children: [],
        },
        { name: 'Personal Care', id: 'personal-care', url: '', children: [] },
        { name: 'Beauty', id: 'beauty', url: '', children: [] },
        { name: 'Auto & Tires', id: 'auto-tires', url: '', children: [] },
        {
            name: 'Household Essentials',
            id: 'household-essentials',
            url: '',
            children: [],
        },
        {
            name: 'Sports & Outdoors',
            id: 'sports-outdoors',
            url: '',
            children: [],
        },
        { name: 'Pets', id: 'pets', url: '', children: [] },
        {
            name: 'School, Office & Art Supplies',
            id: 'school-office-art-supplies',
            url: '',
            children: [],
        },
    ],
}

// ListItem Component
interface ListItemProps extends React.ComponentPropsWithoutRef<'a'> {
    title: string
    children?: React.ReactNode
}

const ListItem = React.forwardRef<HTMLAnchorElement, ListItemProps>(
    ({ className, title, children, ...props }, ref) => {
        return (
            <li key={title}>
                <NavigationMenuLink asChild>
                    <a
                        ref={ref}
                        className={cn(
                            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
                            className
                        )}
                        {...props}
                    >
                        <div className="text-sm font-medium leading-none">
                            {title}
                        </div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {children}
                        </p>
                    </a>
                </NavigationMenuLink>
            </li>
        )
    }
)
ListItem.displayName = 'ListItem'

export function MegaMenu() {
    const categoryData = useMegaCategories()
    const { data: menuData } = useMenuCategories()

    return (
        <div className="z-[21] w-full bg-[#F5F5F5] py-2">
            <ContainerPrimary className="flex flex-row items-center justify-between text-base">
                <NavigationMenu className="bg-transparent">
                    <NavigationMenuList>
                        <NavigationMenuItem className="bg-transparent">
                            <NavigationMenuTrigger className="bg-transparent pl-0">
                                <HambergerMenu className="h-6 w-6" /> Category
                            </NavigationMenuTrigger>
                            <NavigationMenuContent className="w-full overflow-hidden rounded-lg p-0">
                                <ShowCategory
                                    {...data}
                                    children={categoryData?.data?.result}
                                />
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                        {menuData?.result?.map((item) => (
                            <NavigationMenuItem key={item.slug}>
                                <Link
                                    href={`/search/${item.slug}`}
                                    legacyBehavior
                                    passHref
                                >
                                    <NavigationMenuLink
                                        className={cn(
                                            navigationMenuTriggerStyle(),
                                            'bg-transparent'
                                        )}
                                    >
                                        {item.name}
                                    </NavigationMenuLink>
                                </Link>
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>
                {false && (
                    <NavigationMenu className="pointer-events-none opacity-30">
                        <NavigationMenuList>
                            {['Sell', 'Gift Cards'].map((item) => (
                                <NavigationMenuItem key={item}>
                                    <Link href="/" legacyBehavior passHref>
                                        <NavigationMenuLink
                                            className={cn(
                                                navigationMenuTriggerStyle(),
                                                'bg-transparent'
                                            )}
                                        >
                                            {item}
                                        </NavigationMenuLink>
                                    </Link>
                                </NavigationMenuItem>
                            ))}
                            <NavigationMenuItem>
                                <ShowLocation />
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <SelectLanguage />
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                )}
            </ContainerPrimary>
        </div>
    )
}

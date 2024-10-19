import { cn } from '@/lib/utils'
import { Add } from 'iconsax-react'
import type { FC } from 'react'

interface MenuListProps {}

const MenuList: FC<MenuListProps> = ({}) => {
    return (
        <ul className="fixed bottom-0 left-0 right-0 top-0">
            <li>
                <span>Menu </span>
                <button
                    className={cn(
                        'flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm'
                    )}
                >
                    <Add className="rotate-45" />
                </button>
            </li>
            <li>
                <div>
                        <Cir
                </div>
            </li>
        </ul>
    )
}
export default MenuList

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { cn } from '@/lib/utils'
import { ArrowDown2 } from 'iconsax-react'
import type { FC } from 'react'
import {
    MobileFilterLayout,
    MobileFilterLayoutProps,
} from '../mobileFilterLayout'

interface ShowFilterContentProps {}

const ShowFilterContent: FC<
    ShowFilterContentProps & MobileFilterLayoutProps
> = ({ text, title, Arrow, children, className, icon }) => {
    return (
        <>
            <MobileFilterLayout
                text={text}
                title={title}
                Arrow={Arrow}
                className={cn(className, 'lg:hidden')}
                icon={icon}
            >
                {children}
            </MobileFilterLayout>
            <div className="hidden lg:flex">
                <NavigationMenu>
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <NavigationMenuTrigger className="flex flex-row items-start bg-transparent p-0">
                                <span className="relative flex w-fit flex-row items-center justify-between gap-1 rounded-[2rem] bg-[#DEEBFB] px-2 py-1 text-[0.75rem] font-normal">
                                    {icon && icon}
                                    {text}
                                    {Arrow && <ArrowDown2 className="ms-2" />}
                                </span>
                            </NavigationMenuTrigger>
                            <NavigationMenuContent className="flex min-h-fit min-w-80 flex-col justify-start gap-7 overflow-hidden rounded-[1rem] p-5">
                                <span className="w-full pb-7 text-start text-lg font-semibold text-[#000]">
                                    {title}
                                </span>
                                <div>{children}</div>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
        </>
    )
}
export default ShowFilterContent

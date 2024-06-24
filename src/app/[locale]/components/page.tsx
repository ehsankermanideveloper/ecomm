import { Avatar } from '@/components/avatar'
import Footer from '@/components/footer'
import Logo from '@/components/logo/logo'
import LogoWithText from '@/components/logo/logoWithText'
import { MegaMenu } from '@/components/megaMenu'
import type { FC } from 'react'

interface pageProps {}

const page: FC<pageProps> = ({}) => {
    return (
        <div className="flex w-full flex-col items-center">
            <div className="flex flex-row items-center gap-2">
                <h1>Avatar Component</h1>

                <Avatar
                    src="https://github.com/shadcn.png"
                    alt="User Avatar"
                    size="xs"
                    status="online"
                    badge="left-top"
                />
                <Avatar
                    src="https://github.com/shadcn.png"
                    alt="User Avatar"
                    size="sm"
                    status="online"
                    badge="left-bottom"
                />
                <Avatar
                    src="https://github.com/shadcn.png"
                    alt="User Avatar"
                    size="md"
                    status="offline"
                    badge="right-bottom"
                />
                <Avatar
                    src="https://github.com/shadcn.png"
                    alt="User Avatar"
                    size="lg"
                    status="online"
                    badge="right-top"
                />
                <Avatar
                    src="https://github.com/shadcn.png"
                    alt="User Avatar"
                    size="xl"
                    status="offline"
                    badge="right-bottom"
                />
                <Avatar
                    src="https://github.com/shadcn.png"
                    alt="User Avatar"
                    size="2xl"
                    status="offline"
                    badge="right-bottom"
                />
            </div>
            -------------------------------------------------------------------------------------
            <div className="w-full">
                <h1>mega menu</h1>
                <MegaMenu />
            </div>
            -------------------------------------------------------------------------------------
            <div className="w-full">
                <h1>footer</h1>
                <Footer />
            </div>
            ---------------------------------------------------------------------------------------
            <div>
                <Logo />
                <LogoWithText />
            </div>
        </div>
    )
}
export default page

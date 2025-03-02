'use client'
import ContainerPrimary from '@/components/containers/primary'
import DashboardSidebar from '@/components/dashboard/sidebar'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import {
    createContext,
    Dispatch,
    SetStateAction,
    useState,
    type FC,
    type ReactNode,
} from 'react'
import AuthLayout from './AuthLayout'

export const dashboardCTX = createContext<ValueType | undefined>(undefined)

type HeaderType = {
    title: string
    backUrl: string
}
type ValueType = {
    header?: HeaderType
    setHeader?: Dispatch<SetStateAction<HeaderType | undefined>>
}

interface DashboardLayoutProps {
    children: ReactNode
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
    const [header, setHeader] = useState<HeaderType>()

    const value: ValueType = { header, setHeader }

    return (
        <AuthLayout>
            <div className="bg-[#FAFAFA]">
                <dashboardCTX.Provider value={value}>
                    <ContainerPrimary className="relative min-h-screen p-0">
                        <div className="grid flex-1 grid-cols-12 lg:gap-6 lg:py-10">
                            <div className="hidden lg:col-span-3 lg:block">
                                <DashboardSidebar />
                            </div>
                            <div className="col-span-12 flex lg:col-span-9">
                                {children}
                            </div>
                        </div>
                    </ContainerPrimary>
                </dashboardCTX.Provider>
            </div>
        </AuthLayout>
    )
}
export default DashboardLayout

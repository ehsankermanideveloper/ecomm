import { Children } from '@/_types'
import Authorization from '@/components/authorization'
import ContainerPrimary from '@/components/containers/primary'
import DashboardSidebar from '@/components/dashboard/sidebar'


export default function layout({ children }: Children) {
    return (
        <Authorization>
            <div className="bg-[#FAFAFA]" style={{ direction: 'rtl' }}>
                <ContainerPrimary className="min-h-screen p-0">
                    <div className="grid grid-cols-12 lg:gap-6 lg:py-10">
                        <div className="hidden lg:col-span-3 lg:block">
                            <DashboardSidebar />
                        </div>
                        <div className="col-span-12 h-full lg:col-span-9">
                            {children}
                        </div>
                    </div>
                </ContainerPrimary>
            </div>
        </Authorization>
    )
}

import type { FC } from 'react'
import ContainerPrimary from '../containers/primary'

interface CopyRightProps {}

const CopyRight: FC<CopyRightProps> = ({}) => {
    return (
        <div className="bg-[#D9D9D9]">
            <ContainerPrimary className="flex flex-row items-center justify-between py-6 text-sm">
                <span>© 2024 E-Comme. All Rights Reserved.</span>
                <span>Privacy & Policy | Terms & Conditions</span>
            </ContainerPrimary>
        </div>
    )
}
export default CopyRight

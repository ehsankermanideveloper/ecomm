import type { FC } from 'react'

interface CopyRightProps {}

const CopyRight: FC<CopyRightProps> = ({}) => {
    return (
        <div className="bg-[#D9D9D9]">
            <div className="m-auto flex max-w-[1440px] flex-row items-center justify-between py-6 text-sm">
                <span>© 2024 E-Comme. All Rights Reserved.</span>
                <span>Privacy & Policy | Terms & Conditions</span>
            </div>
        </div>
    )
}
export default CopyRight

import type { FC } from 'react'
import CopyRight from './copyRight'

interface indexProps {}

const Footer: FC<indexProps> = ({}) => {
    return (
        <div className="mt-auto">
            <CopyRight />
        </div>
    )
}
export default Footer

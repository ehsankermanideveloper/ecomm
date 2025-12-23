import { Children } from '@/_types'

type Props = {
    className?: string
} & Children

export default function ContainerPrimary(props: Props) {
    return (
        <div
            className={`mx-auto w-full max-w-[82rem] max-lg:px-4 overflow-hidden ${props?.className}`}
        >
            {props?.children}
        </div>
    )
}

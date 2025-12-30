import { Children } from '@/_types'

type Props = {
    className?: string
} & Children

export default function ContainerPrimary(props: Props) {
    return (
        <div
            className={`mx-auto w-full max-w-[82rem] max-xl:px-4 ${props?.className}`}
        >
            {props?.children}
        </div>
    )
}

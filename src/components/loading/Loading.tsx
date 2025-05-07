import type { FC } from 'react'

interface LoadingProps {}

const Loading: FC<LoadingProps> = ({}) => {
      return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-500/40">
            <div className="h-[10vh] w-[10vh] lg:h-[20vh] lg:w-[20vh] animate-spin rounded-full border-t-8 border-blue-500"></div>
        </div>
    )
}
export default Loading

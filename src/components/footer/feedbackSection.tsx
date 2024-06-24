import type { FC } from 'react'
import { Button } from '../ui/button'

interface FeedbackSectionProps {}

const FeedbackSection: FC<FeedbackSectionProps> = ({}) => {
    return (
        <div className="flex flex-col items-center justify-center bg-[#eee] py-8 gap-6">
            <span className="text-2xl font-bold text-[#000000] ">
                We’d love to hear what you think
            </span>
            <Button className="bg-[#F0F7FE] px-7 py-4 text-lg font-semibold text-[#2b59c3] hover:bg-[#F0F7FE] w-72">
                Give a Feedback
            </Button>
        </div>
    )
}
export default FeedbackSection

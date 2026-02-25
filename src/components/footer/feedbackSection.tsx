import type { FC } from 'react'
import { Button } from '../ui/button'

interface FeedbackSectionProps {}

const FeedbackSection: FC<FeedbackSectionProps> = ({}) => {
    return (
        <div className="flex flex-col items-center justify-center gap-6 bg-[#eee] py-8 opacity-30">
            <span className="text-2xl font-bold text-[#000000]">
                We’d love to hear what you think
            </span>
            <Button className="w-72 bg-primary-50 px-7 py-4 text-lg font-semibold text-[#2024E2] hover:bg-primary-50">
                Give a Feedback
            </Button>
        </div>
    )
}
export default FeedbackSection

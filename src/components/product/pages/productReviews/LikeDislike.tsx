import { FC } from 'react'
import { Dislike, Like1 } from 'iconsax-react'

interface IProps {
    likeCount: number
    dislikeCount: number
}

const LikeDislike: FC<IProps> = ({ likeCount, dislikeCount }) => {
    return (
        <div className="flex items-center gap-4 text-sm font-semibold text-grayscale-950">
            <div className="flex items-center gap-2">
                <span>({dislikeCount})</span>
                <button>
                    <Dislike size="20" />
                </button>
            </div>

            <div className="flex items-center gap-2">
                <span>({likeCount})</span>
                <button>
                    <Like1 size="20" />
                </button>
            </div>
        </div>
    )
}

export default LikeDislike

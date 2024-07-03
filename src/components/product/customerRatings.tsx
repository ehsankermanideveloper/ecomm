import React from 'react'
import ProgressBar from '../progress__bar'

export default function CustomerRatings() {
    return (
        <>
            <h3 className="mb-10 text-[2rem] font-bold leading-tight text-black">
                Customer Ratings & Reviews
            </h3>
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-5">
                    <p className="text-[4rem] font-bold leading-tight">
                        4.9 out of 5
                    </p>

                    <div className="flex gap-1 text-lg font-medium">
                        <svg
                            width="24"
                            height="22"
                            viewBox="0 0 24 22"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M11.981 0.0585415C11.987 0.0401153 12.013 0.0401148 12.019 0.058541L14.6897 8.27798C14.6924 8.28622 14.7 8.2918 14.7087 8.2918H23.3511C23.3705 8.2918 23.3786 8.31659 23.3629 8.32798L16.371 13.4079C16.364 13.413 16.3611 13.422 16.3637 13.4302L19.0344 21.6497C19.0404 21.6681 19.0193 21.6834 19.0036 21.672L12.0118 16.5921C12.0047 16.587 11.9953 16.587 11.9882 16.5921L4.99638 21.672C4.9807 21.6834 4.95961 21.6681 4.9656 21.6497L7.63625 13.4302C7.63893 13.422 7.636 13.413 7.62899 13.4079L0.637121 8.32798C0.621446 8.31659 0.629501 8.2918 0.648876 8.2918H9.2913C9.29996 8.2918 9.30764 8.28622 9.31032 8.27798L11.981 0.0585415Z"
                                fill="#FFC700"
                            />
                        </svg>
                        <span className="text-black">4.9</span>
                        <span className="text-[#847379]">(107 Reviews)</span>
                    </div>

                    <div className="mt-5 flex gap-5 text-sm font-semibold">
                        <button className="flex h-10 w-32 items-center justify-center rounded-lg border border-[#3570DB] bg-[#3570DB] text-white">
                            Write a review
                        </button>
                        <button className="flex h-10 w-32 items-center justify-center rounded-lg border border-[#CDCFD2] text-[#3E5D66]">
                            View all reviews
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <ProgressBar title="5 star" percent={50} />
                    <ProgressBar title="4 star" percent={30} />
                    <ProgressBar title="3 star" percent={90} />
                    <ProgressBar title="2 star" percent={20} />
                    <ProgressBar title="1 star" percent={70} />
                </div>
            </div>
        </>
    )
}

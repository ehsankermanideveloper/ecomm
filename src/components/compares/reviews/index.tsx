import React from 'react'
import CardProductReview from '../../cards/product-review'

export default function CompareReviews() {
    return (
        <div className="flex flex-col items-start justify-center gap-5 opacity-30 lg:flex-row">
            <div className="max-w-sm">
                <div className="mb-5">
                    <p className="text-xl font-bold text-black">
                        Most helpful positive review
                    </p>
                    <p className="text-[#595D62]">
                        12 customers found this helpful
                    </p>
                </div>
                <CardProductReview
                    user={{ firstName: 'Darcy', lastName: '' }}
                    rating="4"
                    title="Great material, Come the next Day, Good Price"
                    content="Not usually an Chaharsough clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT"
                    galleries={[
                        {
                            id: '',
                            file: {
                                mimeType: '',
                                link: '/images/product/product-5.png',
                                type: 'IMAGE',
                            },
                        },
                    ]}
                    reply={{
                        name: 'jessica simpson',
                        description:
                            'Hello. This is Lea from Straight Talk Wireless. Thank you for the feedback and the perfect rating. Have a great day!',
                    }}
                />
            </div>

            <div className="hidden self-center lg:block">
                <div className="flex aspect-square w-[5.4375rem] items-center justify-center rounded-full border border-[#CDCFD2] bg-[#F5F5F7] text-2xl font-bold">
                    VS
                </div>
            </div>

            <div className="max-w-sm">
                <div className="mb-5">
                    <p className="text-xl font-bold text-black">
                        Most helpful negative review
                    </p>
                    <p className="text-[#595D62]">
                        12 customers found this helpful
                    </p>
                </div>
                <CardProductReview
                    rating="1"
                    user={{ firstName: 'Lisa', lastName: '' }}
                    title="Poor material, Late to receive"
                    content="I ordered these and Time and True straight leg jeans are what was delivered……I am an amputee with a prosthetic leg and must have a wide leg. Very disappointed.I ordered these and Time and True straight leg jeans are what was delivered……"
                    galleries={[
                        {
                            id: '',
                            file: {
                                mimeType: '',
                                link: '/images/product/product-3.png',
                                type: 'IMAGE',
                            },
                        },
                    ]}
                    reply={{
                        name: 'jessica simpson',
                        description:
                            'I ordered these and Time and True straight leg jeans are what was delivered……I am an amputee with a prosthetic leg and must have a wide leg. Very disappointed.I ordered these and Time and True straight leg jeans are what was delivered……I am an amputee with a prosthetic leg and must have a wide leg. Very disappointed.',
                    }}
                />
            </div>
        </div>
    )
}

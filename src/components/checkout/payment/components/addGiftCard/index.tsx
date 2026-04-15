import PageTitle from '@/components/checkout/pageTitle'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'

import type { FC } from 'react'

interface AddGiftCardProps {}

const AddGiftCard: FC<AddGiftCardProps> = ({}) => {
    return (
        <div className="w-full">
            <PageTitle title="Add Gift Card" />
            <section className="flex w-full flex-row items-center justify-start gap-6">
                <InputWithActionButton
                    className="w-full"
                    button={
                        <Button variant="ghost">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                            >
                                <g clip-path="url(#clip0_2598_1029)">
                                    <path
                                        d="M6.06016 5.99992C6.2169 5.55436 6.52626 5.17866 6.93347 4.93934C7.34067 4.70002 7.81943 4.61254 8.28495 4.69239C8.75047 4.77224 9.17271 5.01427 9.47688 5.3756C9.78106 5.73694 9.94753 6.19427 9.94683 6.66659C9.94683 7.99992 7.94683 8.66659 7.94683 8.66659M8.00016 11.3333H8.00683M14.6668 7.99992C14.6668 11.6818 11.6821 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.6821 1.33325 14.6668 4.31802 14.6668 7.99992Z"
                                        stroke="#727272"
                                        stroke-width="1.33333"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </g>
                                <defs>
                                    <clipPath id="clip0_2598_1029">
                                        <rect
                                            width="16"
                                            height="16"
                                            fill="white"
                                        />
                                    </clipPath>
                                </defs>
                            </svg>
                        </Button>
                    }
                    placeholder="Add a new gift card"
                />
                <Button
                    variant="outline"
                    className="border-[#FF8A00] text-[#FF8A00]"
                >
                    Apply
                </Button>
            </section>
        </div>
    )
}
export default AddGiftCard

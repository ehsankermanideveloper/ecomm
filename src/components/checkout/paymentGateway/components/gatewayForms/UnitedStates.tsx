import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import { CardIcon } from '../svg/card'

interface UnitedStatesProps {
    className?: string
}

const UnitedStates: FC<UnitedStatesProps> = ({ className }) => {
    const t = useTranslations()
    const ActionButton = () => (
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
                        stroke="#98A2B3"
                        stroke-width="1.33333"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_2598_1029">
                        <rect width="16" height="16" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        </Button>
    )

    return (
        <div className="grid grid-cols-12 gap-4">
            <InputWithActionButton
                className="col-span-12"
                label="Name"
                value={'Mis.Maria jacson'}
                button={<ActionButton />}
            />
            <InputWithActionButton
                label="Card Number"
                className="col-span-12"
                icon={CardIcon}
                placeholder="Card number"
                button={<ActionButton />}
            />
            <InputWithActionButton
                label="Expiry Date"
                className="col-span-6"
                placeholder="MM/YY"
                button={<ActionButton />}
            />

            <InputWithActionButton
                label="CVC"
                className="col-span-6"
                placeholder="CVC"
                button={<ActionButton />}
            />
            <section className="col-span-12">
                <label className="text-sm font-medium text-[#3E5D66]">
                    Country
                </label>
                <Select defaultValue="USA">
                    <SelectTrigger className="w-full rounded-lg border border-[#ACC6CD] px-3">
                        <SelectValue placeholder="country" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="USA">United States</SelectItem>
                            <SelectItem value="TU">Türkiye</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </section>
            <InputWithActionButton
                label={t('address')}
                className="col-span-12"
                placeholder={t('address')}
                value={'Street Address 1'}
            />
            <InputWithActionButton
                className="col-span-12"
                placeholder={t('address')}
                value={'Apt or Floor etc'}
            />
            <section className="col-span-6">
                <label className="text-sm font-medium text-[#3E5D66]">
                    City
                </label>
                <Select>
                    <SelectTrigger className="w-full rounded-lg border border-[#ACC6CD] px-3">
                        <SelectValue
                            className="text-[#070707]"
                            placeholder="City"
                        />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="apple">Apple</SelectItem>
                            <SelectItem value="banana">Banana</SelectItem>
                            <SelectItem value="blueberry">Blueberry</SelectItem>
                            <SelectItem value="grapes">Grapes</SelectItem>
                            <SelectItem value="pineapple">Pineapple</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </section>
            <section className="col-span-6">
                <label className="text-sm font-medium text-[#3E5D66]">
                    Province
                </label>
                <Select>
                    <SelectTrigger className="w-full rounded-lg border border-[#ACC6CD] px-3">
                        <SelectValue placeholder="Province" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="apple">Apple</SelectItem>
                            <SelectItem value="banana">Banana</SelectItem>
                            <SelectItem value="blueberry">Blueberry</SelectItem>
                            <SelectItem value="grapes">Grapes</SelectItem>
                            <SelectItem value="pineapple">Pineapple</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </section>
        </div>
    )
}
export default UnitedStates

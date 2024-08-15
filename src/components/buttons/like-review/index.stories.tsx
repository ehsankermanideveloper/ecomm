import { Meta, StoryObj } from '@storybook/react'
import ButtonLikeReview from '.'
import data from './data'

const meta = {
    title: 'Button/Like revies',

    component: ButtonLikeReview,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ButtonLikeReview>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

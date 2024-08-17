import { Meta, StoryObj } from '@storybook/react'
import CardProductReview from '.'
import data from './data'

const meta = {
    title: 'Card/Product review',

    component: CardProductReview,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof CardProductReview>

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: {
        ...data,
    },
}

export default meta

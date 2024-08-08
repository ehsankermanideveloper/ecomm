import { Meta, StoryObj } from '@storybook/react'
import ButtonAddToCart from '.'
import data from './data'

const meta = {
    title: 'Button/Add to cart',

    component: ButtonAddToCart,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ButtonAddToCart>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

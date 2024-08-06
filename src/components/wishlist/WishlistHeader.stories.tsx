import { Meta, StoryObj } from '@storybook/react'
import WishlistHeader from './WishlistHeader'
import data from './data'

const meta = {
    title: 'Components/Wishlists',

    component: WishlistHeader,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto flex h-[70vh] max-w-sm flex-col items-end">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof WishlistHeader>

export default meta

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

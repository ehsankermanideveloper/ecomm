import { Meta, StoryObj } from '@storybook/react'
import Rating from '.'
import data from './data'

const meta = {
    title: 'Components/Rating',
    component: Rating,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Rating>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: { ...data },
}

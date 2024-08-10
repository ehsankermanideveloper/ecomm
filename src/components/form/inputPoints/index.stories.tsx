import { Meta, StoryObj } from '@storybook/react'
import { InputPoints } from './index'
import data from './data'

const meta = {
    title: 'Form/Input points',

    component: InputPoints,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-sm">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof InputPoints>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

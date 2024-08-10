import { Meta, StoryObj } from '@storybook/react'
import { Input } from './index'
import data from './data'

const meta = {
    title: 'Form/Input',

    component: Input,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Input>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

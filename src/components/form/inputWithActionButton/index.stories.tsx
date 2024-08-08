import { Meta, StoryObj } from '@storybook/react'
import { InputWithActionButton } from '.'
import data from './data'

const meta = {
    title: 'Form/Input with action button',

    component: InputWithActionButton,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-sm">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof InputWithActionButton>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

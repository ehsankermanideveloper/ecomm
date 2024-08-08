import { Meta, StoryObj } from '@storybook/react'
import { TextArea } from '.'
import data from './data'

const meta = {
    title: 'Form/Textarea',

    component: TextArea,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-sm">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof meta>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

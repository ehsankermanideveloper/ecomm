import { Meta, StoryObj } from '@storybook/react'
import { CheckBox } from './index'
import data from './data'

const meta = {
    title: 'Form/Checkbox',

    component: CheckBox,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof CheckBox>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

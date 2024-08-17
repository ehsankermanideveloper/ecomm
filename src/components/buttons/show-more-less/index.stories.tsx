import { Meta, StoryObj } from '@storybook/react'
import ButtonShowMoreLess from '.'
import data from './data'

const meta = {
    title: 'Button/More or Less',

    component: ButtonShowMoreLess,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ButtonShowMoreLess>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

import { Meta, StoryObj } from '@storybook/react'
import ButtonChangeModel from '.'
import data from './data'
import { fn } from '@storybook/test'

const meta = {
    title: 'Button/Change model',

    component: ButtonChangeModel,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ButtonChangeModel>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data, onClick: fn() },
}

export default meta

import { Meta, StoryObj } from '@storybook/react'
import Button3dImage from '.'
import data from './data'
import { fn } from '@storybook/test'

const meta = {
    title: 'Button/3d image',

    component: Button3dImage,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Button3dImage>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: {
        ...data,
        onClick: fn(),
    },
}

export default meta

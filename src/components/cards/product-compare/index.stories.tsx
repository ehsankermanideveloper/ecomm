import { Meta, StoryObj } from '@storybook/react'
import CardProductCompare from '.'
import data from './data'

const meta = {
    title: 'Card/Product compare',

    component: CardProductCompare,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-sm">
                <Story />
            </div>
        ),
    ],

    parameters: {
        nextjs: {
            appDirectory: true, // 👈 Set this
        },
    },
} satisfies Meta<typeof CardProductCompare>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: {
        ...data,
    },

    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/wr9WscSa524IwbPq8HnEH3/E-comm-Clients-(Dev)?node-id=6-10500&t=XPZfAxHDXtswnP3B-4',
        },
    },
}

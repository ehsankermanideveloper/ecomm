import { Meta, StoryObj } from '@storybook/react'
import ButtonBack from '.'
import data from './data'

const meta = {
    title: 'Button/Back',

    component: ButtonBack,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],

    parameters: {
        nextjs: {
            appDirectory: true,
        },
    },
} satisfies Meta<typeof ButtonBack>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

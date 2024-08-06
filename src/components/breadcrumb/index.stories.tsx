import { Meta, StoryObj } from '@storybook/react'
import Breadcrumb from '.'
import data from './data'

const meta = {
    title: 'Components/Breadcrumb',

    component: Breadcrumb,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Breadcrumb>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: { ...data },
}

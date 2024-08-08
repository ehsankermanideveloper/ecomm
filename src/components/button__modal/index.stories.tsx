import { Meta, StoryObj } from '@storybook/react'
import ButtonModal from '.'
import data from './data'

const meta = {
    title: 'Button/Modal',

    component: ButtonModal,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ButtonModal>

type Story = StoryObj<typeof meta>

export const component: Story = {
    args: { ...data },
}

export default meta

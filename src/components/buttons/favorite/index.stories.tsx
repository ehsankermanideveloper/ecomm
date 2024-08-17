import { Meta, StoryObj } from '@storybook/react'
import ButtonFavorite from '.'
import data from './data'

const meta = {
    title: 'Button/Favorite',

    component: ButtonFavorite,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="relative mx-auto max-w-xs py-10">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ButtonFavorite>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: { ...data },
}

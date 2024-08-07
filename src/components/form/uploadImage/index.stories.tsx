import { Meta, StoryObj } from '@storybook/react'
import { UploadImage } from '.'
import data from './data'

const meta = {
    title: 'Form/Upload image',

    component: UploadImage,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <div className="mx-auto max-w-xl">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof UploadImage>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: { ...data },
}

import type { Meta, StoryObj } from '@storybook/react'
import ModalProductGallery from './index'
import { galleries } from './data-static'

const meta = {
    title: 'Modal/ProductGallery',
    component: ModalProductGallery,
    parameters: {
        layout: 'centered',
    },

    tags: ['autodocs'],

    decorators: [(Story) => <div className="max-w-[30vw]">{Story()}</div>],
} satisfies Meta<typeof ModalProductGallery>

export default meta

type Story = StoryObj<typeof meta>

export const Galleries: Story = {
    args: {
        galleries,
    },

    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/wr9WscSa524IwbPq8HnEH3/E-comm-Clients-(Dev)?node-id=28-120847&t=z1aBPzSw9e2BP2ET-4',
        },
    },
}

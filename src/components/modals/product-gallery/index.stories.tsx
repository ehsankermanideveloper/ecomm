import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from '@storybook/test'
import ModalProductGallery from '.'
import ContainerProduct from '../../containers/product'
import { galleries } from './data'

const meta = {
    title: 'Modal/Product gallery',
    component: ModalProductGallery,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <ContainerProduct>
                <Story />
            </ContainerProduct>
        ),
    ],
} satisfies Meta<typeof ModalProductGallery>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: {
        defaultIndex: 0,
    },

    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/wr9WscSa524IwbPq8HnEH3/E-comm-Clients-(Dev)?node-id=28-120847&t=z1aBPzSw9e2BP2ET-4',
        },
    },

    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        const nextBtn = canvas.getByRole('button', {
            name: /next slide/i,
        })
        await expect(nextBtn).toBeInTheDocument()
        await userEvent.click(nextBtn)

        const prevBtn = canvas.getByRole('button', {
            name: /preview slide/i,
        })
        await expect(prevBtn).toBeInTheDocument()
        await userEvent.click(prevBtn)
    },
}

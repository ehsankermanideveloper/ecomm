import { Meta, StoryObj } from '@storybook/react'
import CardSeller from '.'
import ContainerProduct from '../container__product'
import data from './data'
import { expect, userEvent, within } from '@storybook/test'

const meta = {
    title: 'Card/Seller',

    component: CardSeller,

    tags: ['autodocs'],

    decorators: [(Story) => <ContainerProduct>{Story()}</ContainerProduct>],
} satisfies Meta<typeof CardSeller>

export default meta

type Story = StoryObj<typeof CardSeller>

export const Component: Story = {
    args: {
        name: data.name,
        satisfaction: data.satisfaction,
        quality: data.quality,
        currency: data.currency,
        price: data.price,
    },

    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        const addtocardBtn = canvas.getByRole('button', {
            name: /Add to cart/i,
        })
        await expect(addtocardBtn).toBeInTheDocument()
        await userEvent.click(addtocardBtn)
    },

    parameters: {
        design: {
            type: 'figma',
            link: 'https://www.figma.com/design/wr9WscSa524IwbPq8HnEH3/E-comm-Clients-(Dev)?node-id=6-7552&t=GLlQCmMdx6BR4REi-11',
        },
    },
}

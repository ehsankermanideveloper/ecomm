import { Meta, StoryObj } from '@storybook/react'
import Sellers from '.'
import ContainerProduct from '@/components/container__product'
import data from './data'

const meta = {
    title: 'Product/Sellers',

    component: Sellers,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <ContainerProduct>
                <Story />
            </ContainerProduct>
        ),
    ],
} satisfies Meta<typeof Sellers>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: {
        sellers: data,
    },

    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/wr9WscSa524IwbPq8HnEH3/E-comm-Clients-(Dev)?node-id=6-7552&t=GLlQCmMdx6BR4REi-11',
        },
    },
}

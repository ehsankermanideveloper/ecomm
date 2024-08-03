import { Meta, StoryObj } from '@storybook/react'
import SliderProduct from '.'
import ContainerProduct from '../container__product'
import { galleries } from '../modal__product-gallery/data'

type Component = typeof SliderProduct

const meta = {
    title: 'Product/Slider',

    component: SliderProduct,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <ContainerProduct>
                <Story />
            </ContainerProduct>
        ),
    ],
} satisfies Meta<Component>

export default meta

type Story = StoryObj<Component>

export const Component: Story = {
    args: {
        galleries,
    },
}

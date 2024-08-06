import { Meta, StoryObj } from '@storybook/react'
import AboutProduct from '.'
import data from './data'
import ContainerProduct from '@/components/container__product'

const meta = {
    title: 'Product/About',

    component: AboutProduct,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <ContainerProduct>
                <Story />
            </ContainerProduct>
        ),
    ],
} satisfies Meta<typeof AboutProduct>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: {
        description: data.description,
        specification: data.specification,
    },
}

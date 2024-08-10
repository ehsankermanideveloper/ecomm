import { Meta, StoryObj } from '@storybook/react'
import AllReviews from '.'
import data from './data'
import ContainerProduct from '@/components/container__product'

const meta = {
    title: 'Product/Reviews',
    component: AllReviews,

    tags: ['autodocs'],

    decorators: [
        (Story) => (
            <ContainerProduct>
                <Story />
            </ContainerProduct>
        ),
    ],
} satisfies Meta<typeof AllReviews>

type Story = StoryObj<typeof meta>

export const Component: Story = {
    args: {
        ...data,
    },
}

export default meta

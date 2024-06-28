import type { Meta, StoryObj } from '@storybook/react'
import Title from './Title'

const meta = {
    title: 'Components/Carousel Title',
    component: Title,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
    },
    decorators: [
        (Story) => (
            <div className="m-5 rounded-lg p-5 shadow-md">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Title>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        title: 'Some Products',
        url: '#',
    },
    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/wr9WscSa524IwbPq8HnEH3/E-comm-Clients-(Dev)?node-id=4-5505&t=dXQpw2WMckv0MuH2-4',
        },
    },
}

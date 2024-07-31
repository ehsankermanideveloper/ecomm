import '@/app/styles.css'
import AppProviders from '@/appProviders'
import type { Preview } from '@storybook/react'

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
    decorators: [(Story) => <AppProviders>{Story()}</AppProviders>],
}

export default preview

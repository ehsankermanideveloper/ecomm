import '@/app/styles.css'
import React from 'react'
import AppProviders from '../src/appProviders'
import type { Preview } from '@storybook/react'
import { locales } from '../src/config'

import en from '../messages/en.json'
import de from '../messages/de.json'
import ar from '../messages/ar.json'

const messages: Record<string, any> = { en, de, ar }

const nextIntl = {
    defaultLocale: 'en',
    messages,
}

const preview: Preview = {
    initialGlobals: {
        locale: 'en',
        locales,
    },

    parameters: {
        nextIntl,
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
    decorators: [
        (Story) => (
            <AppProviders>
                <Story />
            </AppProviders>
        ),
    ],
}

export default preview

import * as Sentry from '@sentry/nextjs'

import { baseSentryOptions, isSentryEnabled } from './src/lib/sentry/config'

if (isSentryEnabled()) {
    Sentry.init({
        ...baseSentryOptions(),
    })
}

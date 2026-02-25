import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import React from 'react'
import { Button } from '../ui/button'
import Link from 'next/link'
// import * as Sentry from "@sentry/nextjs";
// import Error from "next/error";
// import { useEffect } from "react";

export default async function Page404() {
    const t = await getTranslations()
    
    // useEffect(() => {
    //     Sentry.captureException(error)
    // }, [error])

    return (
        <div className="mx-auto flex w-full max-w-[380px] flex-col items-center justify-center gap-10 lg:max-w-[1340px] lg:flex-row">
            <Image
                width={480}
                height={480}
                alt="404"
                src={'/errorPage/page404.png'}
            />

            <div className="mx-auto flex h-[400px] w-[400px] flex-col items-start justify-center gap-1 p-4">
                <h1 className="text-3xl font-bold text-grayscale-950">
                    {t('not-found-page-title')}
                </h1>
                <h3 className="text-sm font-medium text-grayscale-700">
                    {t('not-found-page-content')}
                </h3>
                <section className="m-y my-5 flex flex-row items-center justify-start gap-4">
                    <Link href={'/'}>
                        <Button
                            className="border-grayscale-300 text-gray-700"
                            variant={'outline'}
                            size={'sm'}
                        >
                            {t('go-home')}
                        </Button>
                    </Link>
                    <Link href={'/dashboard'}>
                        <Button variant={'default'} size={'sm'}>
                            {t('back-to-dashboard')}
                        </Button>
                    </Link>
                </section>
            </div>
        </div>
    )
}

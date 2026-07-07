'use client'
import Image from 'next/image'
import { type FC } from 'react'

import { AuthModal } from './AuthModal'
import TextSwiper from './TextSwiper.tsx/TextSwiper'

interface SignInProps {}

const SignIn: FC<SignInProps> = ({}) => {
    
    return (
        <div className="fixed bottom-0 left-0 right-0 top-0 z-[100] flex flex-row bg-[#E8F2FD] p-0 lg:p-9">
            <AuthModal  className="flex h-[100vh] w-full flex-col justify-between overflow-hidden rounded-3xl bg-white p-4 pb-7 pt-9 lg:h-full lg:max-w-[26.875rem]" />

            <div className="relative hidden h-full w-full grid-cols-3 grid-rows-3 divide-x-[0.0625rem] divide-y-[0.0625rem] divide-[#C0DAFD] p-4 lg:grid">
                <div className="absolute bottom-0 start-5 z-[100] h-fit w-fit max-w-[37.5rem]">
                    <TextSwiper />
                </div>

                <div className="p-4">
                     <Image
                   loading="lazy"
                        alt=""
                        src={'/images/auth/1.svg'}
                        priority={false}
                        width={200}
                        height={200}
                        className="animate-spin1 h-full w-full"
                    />
                </div>
                <div className="p-10"></div>
                <div className="p-10"></div>
                <div className="p-10"></div>
                <div className="p-10">
                     <Image
                   loading="lazy"
                        alt=""
                        src={'/images/auth/2.svg'}
                        priority={false}
                        width={200}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
                <div className="p-10">
                     <Image
                   loading="lazy"
                        alt=""
                        src={'/images/auth/3.svg'}
                        width={200}
                        priority={false}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
                <div className="p-10">
                     <Image
                   loading="lazy"
                        alt=""
                        src={'/images/auth/4.svg'}
                        width={200}
                        priority={false}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
                <div className="p-10"></div>
                <div className="p-10">
                     <Image
                   loading="lazy"
                        alt=""
                        src={'/images/auth/5.svg'}
                        priority={false}
                        width={200}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
            </div>
        </div>
    )
}
export default SignIn

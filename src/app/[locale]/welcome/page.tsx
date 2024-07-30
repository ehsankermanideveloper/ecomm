import Header from '@/components/header'
import LogoWithText from '@/components/logo/logoWithText'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Welcome(props) {
    const { locale } = props?.params

    return (
        <div className="fixed z-50 flex h-[100vh] w-full flex-col bg-[#E8F2FD]">
            <Header lg />
            <div className="m-auto flex h-full w-full flex-col gap-16 rounded-3xl bg-white px-8 py-10 lg:h-fit lg:max-w-[430px]">
                <LogoWithText />
                <section className="flex flex-col justify-center gap-4">
                    <span className="text-3xl font-normal text-[#070707]">
                        <strong>Welcome to E-</strong>Comme
                    </span>
                    <p className="text-lg font-normal text-[#4b737e]">
                        You are a member of E-comme and millions of different
                        products are available to you
                    </p>
                    <Link href={`/${locale}`}>
                        <Button className="float-right h-12 w-full rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg">
                            Back to E-Comme
                        </Button>
                    </Link>
                    <span className="mx-auto cursor-pointer text-[#3570DB]">
                        Completion of specifications
                    </span>
                </section>
            </div>
        </div>
    )
}

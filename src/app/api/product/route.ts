import { NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'

export async function POST(req: Request) {
    try {
        const { path } = await req.json()
        if (!path)
            return NextResponse.json(
                { error: 'Path is required' },
                { status: 400 }
            )
        path?.map((url: string) => {
            if (!path)
                return NextResponse.json(
                    { error: 'Path is required' },
                    { status: 400 }
                )
            console.log({ url })
            revalidatePath(url)
        })
        console.info('revalidate done')
        return NextResponse.json({ revalidated: true, path })
    } catch (error) {
        return NextResponse.json(
            { error: 'Something went wrong' },
            { status: 500 }
        )
    }
}

export async function GET() {
    revalidateTag('product')
    return NextResponse.json({ revalidated: true })
}

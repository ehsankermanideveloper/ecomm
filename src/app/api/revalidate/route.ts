import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'

export async function POST(req: Request) {
    console.log({ req })

    try {
        const { path } = await req.json()
        if (!path)
            return NextResponse.json(
                { error: 'Path is required' },
                { status: 400 }
            )
        console.info('revalidate done')
        revalidatePath(path)
        return NextResponse.json({ revalidated: true, path })
    } catch (error) {
        return NextResponse.json(
            { error: 'Something went wrong' },
            { status: 500 }
        )
    }
}

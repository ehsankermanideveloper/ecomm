import { FC } from 'react'

const getYouTubeEmbedUrl = (url: string): string | null => {
    const regExp =
        /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11
        ? `https://www.youtube.com/embed/${match[2]}`
        : null
}

interface IProps {
    videoLink: string
}

const EmbedVideo: FC<IProps> = ({ videoLink }) => {
    if (videoLink.startsWith('<iframe')) {
        const modifiedIframe = videoLink.replace(
            '<iframe',
            '<iframe class="h-full w-full rounded-2xl"'
        )
        return (
            <section className="flex flex-col gap-4">
                <div
                    className="aspect-video"
                    dangerouslySetInnerHTML={{ __html: modifiedIframe }}
                />
            </section>
        )
    } else {
        const embedUrl = getYouTubeEmbedUrl(videoLink)
        if (!embedUrl) {
            return null
        }

        return (
            <section className="flex flex-col gap-4">
                <div className="aspect-video">
                    <iframe
                        src={embedUrl}
                        title="Product Video"
                        className="h-full w-full rounded-2xl"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            </section>
        )
    }
}

export default EmbedVideo

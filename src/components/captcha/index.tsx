import useGetCaptcha from '@/queries/captcha/useGetCaptcha'
interface CaptchaProps {
    uid: string
}

const Captcha = ({ uid }: CaptchaProps) => {
    const { data, loading } = useGetCaptcha(uid)

    if (loading) <div>loading</div>

    return (
        <div
            className="flex w-full flex-row items-center justify-center"
            dangerouslySetInnerHTML={{ __html: data }}
        />
    )
}
export default Captcha

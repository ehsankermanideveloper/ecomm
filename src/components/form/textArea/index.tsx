import { type TextArea } from './type'

export function TextArea({ label, required, error, ...rest }: TextArea) {
    const id = label.split(' ').join('-').toLocaleLowerCase()
    return (
        <div className="relative flex flex-col gap-1.5">
            <label
                htmlFor={id}
                className="relative flex items-center gap-1.5 text-sm font-semibold text-grayscale-950"
            >
                {label}
                {required && <span className="text-error-600">*</span>}
            </label>
            <textarea
                id={id}
                className="h-24 w-full resize-none rounded-lg border border-[#ACC6CD] p-4 font-normal text-grayscale-950 placeholder:text-sm placeholder:text-grayscale-600 focus-within:outline-none"
                style={{
                    boxShadow: '0px 1px 2px 0px #1018280D',
                }}
                {...rest}
            />
            {error && (
                <span className="mt-1 text-sm text-red-500">{error}</span>
            )}
        </div>
    )
}

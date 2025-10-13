export default function LightShape() {
    return (
        <div className="absolute left-1/2 z-0 flex w-full max-w-screen-2xl -translate-x-1/2 items-start justify-between overflow-x-hidden md:justify-around">
            <img
                alt=""
                src="/landing/landing-lights.png"
                className="-ms-20 w-64 sm:w-72 md:me-0 md:w-80 lg:w-auto"
            />
            <img
                alt=""
                src="/landing/landing-lights.png"
                className="-me-20 w-64 scale-x-[-1] sm:w-72 md:ms-0 md:w-80 lg:w-auto"
            />
        </div>
    )
}

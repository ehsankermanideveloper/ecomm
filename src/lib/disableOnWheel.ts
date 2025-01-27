export default function disableOnWheel(e: React.FocusEvent<HTMLInputElement>) {
    e.target.addEventListener(
        "wheel",
        (event) => {
            event.preventDefault();
        },
        { passive: false }
    );
}

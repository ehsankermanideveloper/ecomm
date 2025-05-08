import { cn } from "@/lib/utils";
import type { FC, ReactNode } from "react";

interface ShowKeyValueProps {
    title: ReactNode;
    value: ReactNode;
    className?: string;
}

const ShowKeyValue: FC<ShowKeyValueProps> = ({ className, title, value }) => {
    return (
        <div
            className={cn(
                "flex flex-row items-center justify-start gap-2 text-grayscale-700 text-sm font-medium capitalize",
                className
            )}
        >
            {title}
            <div className="text-grayscale-950">{value}</div>
        </div>
    );
};
export default ShowKeyValue;
